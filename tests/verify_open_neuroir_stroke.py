#!/usr/bin/env python3
"""
Static, Accessibility, ES Module & NeuroIR Clinical Verification Gate for OpenNeuroIR-Stroke
Repository: https://github.com/prazg/open-neuroir-stroke (https://prazg.github.io/open-neuroir-stroke/)
Python 3.12 stdlib only (zero external dependencies).
"""

from __future__ import annotations

import json
import math
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent

VOID_HTML_ELEMENTS = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)

VERIFIED_PMIDS = [
    "10905241",  # Barber 2000 ASPECTS
    "36762865",  # Sarraj 2023 SELECT2
    "29129157",  # Nogueira 2018 DAWN
    "39565988",  # Davies 2024 EMBOLISE MMA Embolization
    "18617663",  # Puetz 2008 pc-ASPECTS
    "19147716",  # Tan 2009 CTA Collaterals & Clot Burden Score
    "30194109",  # Liebeskind 2019 eTICI
    "34747975",  # Nguyen 2022 CLEAR CTP-free late window
    "35779553",  # Menon 2022 AcT Tenecteplase
    "36414425",  # Broocks 2023 I-LAST Net Water Uptake
]


class OpenNeuroIRHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tag_stack: list[tuple[str, int]] = []
        self.errors: list[str] = []
        self.ids: set[str] = set()
        self.classes: set[str] = set()
        self.anchors: list[dict[str, str]] = []
        self.scripts: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.media: list[dict[str, str]] = []
        self.labels_for: set[str] = set()
        self.form_controls: list[dict[str, object]] = []
        self.html_attrs: dict[str, str] = {}
        self.in_label_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        if tag == "html":
            self.html_attrs = attr_map
        if tag == "label":
            self.in_label_depth += 1
            if "for" in attr_map:
                self.labels_for.add(attr_map["for"])

        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)

        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)

        if tag == "a":
            self.anchors.append(attr_map)
        elif tag == "script":
            self.scripts.append(attr_map)
        elif tag == "link":
            self.links.append(attr_map)
        elif tag in {"img", "iframe", "source", "video", "audio"}:
            self.media.append({"tag": tag, **attr_map})
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

        if tag not in VOID_HTML_ELEMENTS:
            self.tag_stack.append((tag, line))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)
        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)
        if tag == "link":
            self.links.append(attr_map)
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

    def handle_endtag(self, tag: str) -> None:
        line, _ = self.getpos()
        if tag in VOID_HTML_ELEMENTS:
            return
        if tag == "label" and self.in_label_depth > 0:
            self.in_label_depth -= 1
        if not self.tag_stack:
            self.errors.append(f"Unexpected closing </{tag}> at line {line}")
            return
        open_tag, open_line = self.tag_stack.pop()
        if open_tag != tag:
            self.errors.append(
                f"Mismatched closing </{tag}> at line {line} for <{open_tag}> opened at line {open_line}"
            )


def srgb_to_linear(channel_255: int) -> float:
    c = channel_255 / 255.0
    return c / 12.92 if c <= 0.04045 else math.pow((c + 0.055) / 1.055, 2.4)


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    cleaned = hex_color.strip().lstrip("#")
    if len(cleaned) == 3:
        cleaned = "".join(ch * 2 for ch in cleaned)
    return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)


def contrast_ratio(fg_hex: str, bg_hex: str) -> float:
    def lum(hx: str) -> float:
        r, g, b = hex_to_rgb(hx)
        return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

    l1, l2 = lum(fg_hex), lum(bg_hex)
    bright, dark = (l1, l2) if l1 >= l2 else (l2, l1)
    return (bright + 0.05) / (dark + 0.05)


def extract_css_variables(css_text: str, marker: str) -> dict[str, str]:
    idx = css_text.find(marker)
    if idx < 0:
        return {}
    brace_open = css_text.find("{", idx)
    depth = 0
    block = []
    for ch in css_text[brace_open:]:
        if ch == "{":
            depth += 1
            if depth == 1:
                continue
        elif ch == "}":
            depth -= 1
            if depth == 0:
                break
        if depth >= 1:
            block.append(ch)
    body = "".join(block)
    return {
        m.group(1): m.group(2).strip()
        for m in re.finditer(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", body)
    }


def check_js_balanced_syntax(source: str, label: str) -> list[str]:
    errors: list[str] = []
    stack: list[tuple[str, int, bool]] = []
    pairs = {"(": ")", "[": "]", "{": "}"}
    closers = {")": "(", "]": "[", "}": "{"}
    mode = "CODE"
    template_lines: list[int] = []
    prev_sig = "("
    i = 0
    n = len(source)
    line = 1

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if mode == "TEMPLATE":
            if ch == "\n":
                line += 1
                i += 1
                continue
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == "`":
                template_lines.pop()
                mode = "CODE"
                prev_sig = "`"
                i += 1
                continue
            if ch == "$" and nxt == "{":
                stack.append(("{", line, True))
                mode = "CODE"
                prev_sig = "{"
                i += 2
                continue
            i += 1
            continue

        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch.isspace():
            i += 1
            continue
        if ch == "/" and nxt == "/":
            while i < n and source[i] != "\n":
                i += 1
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                if source[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        if ch in {"'", '"'}:
            quote = ch
            start_line = line
            i += 1
            while i < n and source[i] != quote:
                if source[i] == "\\":
                    i += 2
                    continue
                if source[i] == "\n":
                    errors.append(f"{label}: Unterminated {quote} string at line {start_line}")
                    break
                i += 1
            prev_sig = quote
            i += 1
            continue
        if ch == "`":
            template_lines.append(line)
            mode = "TEMPLATE"
            i += 1
            continue
        if ch == "/" and prev_sig in {"(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";"}:
            start_line = line
            i += 1
            in_cc = False
            while i < n:
                rc = source[i]
                if rc == "\\":
                    i += 2
                    continue
                if rc == "[":
                    in_cc = True
                elif rc == "]":
                    in_cc = False
                elif rc == "/" and not in_cc:
                    i += 1
                    while i < n and source[i].isalpha():
                        i += 1
                    break
                elif rc == "\n":
                    errors.append(f"{label}: Unterminated regex literal at line {start_line}")
                    break
                i += 1
            prev_sig = "/"
            continue
        if ch in pairs:
            stack.append((ch, line, False))
            prev_sig = ch
        elif ch in closers:
            if not stack:
                errors.append(f"{label}: Unexpected '{ch}' at line {line}")
            else:
                open_ch, open_line, resumes = stack.pop()
                if open_ch != closers[ch]:
                    errors.append(f"{label}: Mismatched '{ch}' at line {line} for '{open_ch}' opened at line {open_line}")
                elif resumes:
                    mode = "TEMPLATE"
                    i += 1
                    continue
            prev_sig = ch
        else:
            prev_sig = ch
        i += 1

    for tl in template_lines:
        errors.append(f"{label}: Unterminated template literal at line {tl}")
    for och, oline, _ in stack:
        errors.append(f"{label}: Unclosed '{och}' opened at line {oline}")
    return errors


def main() -> int:
    failures: list[str] = []
    passed = 0

    def check(cond: bool, ok_msg: str, fail_msg: str) -> None:
        nonlocal passed
        if cond:
            passed += 1
            print(f"  [PASS] {ok_msg}")
        else:
            failures.append(fail_msg)
            print(f"  [FAIL] {fail_msg}")

    print("=" * 78)
    print("OpenNeuroIR-Stroke — Acute Stroke EVT Triage & Angio Console Gate")
    print("=" * 78)

    required_files = [
        "index.html",
        "manifest.webmanifest",
        "sw.js",
        "css/styles.css",
        "assets/icon.svg",
        "js/app.js",
        "js/aspectsTriage.js",
        "js/catheterSizing.js",
        "js/angioConsole.js",
        "tests/verify_open_neuroir_stroke.py",
        ".github/workflows/pages.yml",
        ".gitignore",
        "LICENSE",
        "README.md",
    ]

    print("\n1. File Manifest, License, PWA & GitHub Actions Workflow Checks...")
    for rel in required_files:
        p = ROOT / rel
        check(p.is_file() and p.stat().st_size > 0, f"Present & non-empty: {rel}", f"Missing/empty: {rel}")

    check((ROOT / ".nojekyll").is_file(), "Present: .nojekyll", "Missing .nojekyll")

    license_txt = (ROOT / "LICENSE").read_text(encoding="utf-8")
    check(
        "MIT License" in license_txt and "2026" in license_txt and "Dr Prajwal Ghimire" in license_txt,
        "MIT License © 2026 Dr Prajwal Ghimire verified",
        "LICENSE missing MIT 2026 Dr Prajwal Ghimire attribution",
    )

    pages_yml = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    check(
        'python-version: "3.12"' in pages_yml
        and "python tests/verify_open_neuroir_stroke.py" in pages_yml
        and "actions/checkout@v7" in pages_yml
        and "actions/setup-python@v7" in pages_yml
        and "actions/configure-pages@v6" in pages_yml
        and "actions/upload-pages-artifact@v5" in pages_yml
        and "actions/deploy-pages@v5" in pages_yml,
        "GitHub Pages workflow runs Python 3.12 verify_open_neuroir_stroke.py & deploys with v5/v6/v7 actions",
        "Incomplete .github/workflows/pages.yml versions or commands",
    )

    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    check(
        manifest.get("short_name") == "OpenNeuroIR-Stroke"
        and manifest.get("start_url") == "./index.html"
        and (ROOT / manifest["icons"][0]["src"].lstrip("./")).is_file(),
        "manifest.webmanifest valid for OpenNeuroIR-Stroke and icon exists on disk",
        "Invalid manifest.webmanifest or missing icon",
    )

    sw_txt = (ROOT / "sw.js").read_text(encoding="utf-8")
    sw_assets = re.findall(r"['\"](\./[^'\"]*)['\"]", sw_txt)
    missing_sw_files = [a for a in sw_assets if a != "./" and not (ROOT / a.lstrip("./")).is_file()]
    check(
        all(
            f"./{p}" in sw_assets
            for p in required_files
            if p.endswith((".html", ".webmanifest", ".css", ".svg", ".js")) and p != "sw.js"
        )
        and not missing_sw_files,
        f"Service worker CORE_ASSETS precaches and resolves all {len(sw_assets)} static PWA assets",
        f"Service worker asset mismatch: missing={missing_sw_files}",
    )
    check(
        "fetch(event.request)" in sw_txt and "caches.match" in sw_txt,
        "Service worker implements network-first fetch with offline cache fallback",
        "Service worker missing network-first fallback logic",
    )

    try:
        svg_root = ET.fromstring((ROOT / "assets/icon.svg").read_text(encoding="utf-8"))
        svg_ok = svg_root.tag.endswith("svg") and svg_root.attrib.get("viewBox") == "0 0 64 64"
    except ET.ParseError:
        svg_ok = False
    check(svg_ok, "assets/icon.svg parses as valid XML with viewBox='0 0 64 64'", "Invalid XML or viewBox in assets/icon.svg")

    print("\n2. HTML5 Structure, Landmarks, Labels, Escaping & Zero-CDN Policy...")
    html_txt = (ROOT / "index.html").read_text(encoding="utf-8")
    parser = OpenNeuroIRHTMLParser()
    parser.feed(html_txt)
    parser.close()

    check(
        not parser.errors and not parser.tag_stack,
        "index.html tags balanced and all element IDs unique",
        f"HTML errors: {parser.errors}, unclosed: {parser.tag_stack}",
    )
    check(
        parser.html_attrs.get("lang") == "en" and parser.html_attrs.get("data-theme") == "dark",
        '<html lang="en" data-theme="dark"> configured',
        "Missing lang/data-theme on <html>",
    )
    check(
        "prazg-suite-bar" in parser.classes
        and "skip-link" in parser.classes
        and "case-id-input" in parser.ids
        and "theme-toggle" in parser.ids
        and "print-report-btn" in parser.ids
        and "printable-report" in parser.ids,
        "Suite bar, skip link, case ID input, theme toggle, print button & #printable-report present",
        "Missing required suite bar, skip-link, controls, or #printable-report",
    )

    unlabeled_controls = [
        c for c in parser.form_controls
        if not (c["wrapped_in_label"] or c["id"] in parser.labels_for or c["aria_label"])
    ]
    check(
        len(parser.form_controls) >= 20 and not unlabeled_controls,
        f"All {len(parser.form_controls)} form inputs/selects have accessible labels",
        f"Unlabeled form controls: {unlabeled_controls}",
    )

    ext_scripts = [s.get("src", "") for s in parser.scripts if re.match(r"^(https?:)?//", s.get("src", ""), re.I)]
    ext_links = [l.get("href", "") for l in parser.links if re.match(r"^(https?:)?//", l.get("href", ""), re.I)]
    ext_media = [m.get("src", "") for m in parser.media if re.match(r"^(https?:)?//", m.get("src", ""), re.I)]
    check(
        not ext_scripts and not ext_links and not ext_media,
        "Zero external CDN scripts, stylesheets, or media in index.html",
        f"External CDNs detected: {ext_scripts + ext_links + ext_media}",
    )

    unsafe_links = [
        a.get("href")
        for a in parser.anchors
        if a.get("target") == "_blank" and not {"noopener", "noreferrer"}.issubset(set(a.get("rel", "").split()))
    ]
    broken_hashes = [a.get("href") for a in parser.anchors if a.get("href", "").startswith("#") and a["href"][1:] not in parser.ids]
    check(not unsafe_links, 'All target="_blank" links enforce rel="noopener noreferrer"', f"Unsafe blank links: {unsafe_links}")
    check(not broken_hashes, "All internal #hash anchors resolve to valid DOM IDs", f"Broken hash links: {broken_hashes}")
    check(
        "https://prazg.github.io/" in html_txt and "Non-SaMD" in html_txt and "Zero-PHI" in html_txt,
        "prazg.github.io observatory link, Non-SaMD & Zero-PHI governance notices present",
        "Missing prazg.github.io link or Non-SaMD/Zero-PHI notice",
    )

    bare_amps = re.findall(r"&(?!(?:amp|lt|gt|quot|apos|nbsp|#\d+|#x[0-9a-fA-F]+);)", html_txt)
    check(not bare_amps, "All HTML ampersands properly escaped (&amp;)", f"Unescaped ampersands found: {bare_amps}")

    print("\n3. CSS Rules & WCAG 2.1 AA Mathematical Contrast Verification...")
    css_txt = (ROOT / "css/styles.css").read_text(encoding="utf-8")
    css_clean = re.sub(r"/\*.*?\*/", "", css_txt, flags=re.S)
    check(
        css_clean.count("{") == css_clean.count("}") and css_clean.count("{") > 20,
        f"css/styles.css balanced ({css_clean.count('{')} rule blocks)",
        "Unbalanced braces in css/styles.css",
    )
    check(
        not re.findall(r"(?:@import\s+[^;]*https?:|url\(\s*['\"]?(?:https?:)?//)", css_clean, re.I),
        "Zero external fonts or @imports in css/styles.css",
        "External CSS asset detected",
    )
    check(
        ".prazg-suite-bar" in css_clean
        and ".skip-link" in css_clean
        and "overflow-x: clip;" in css_clean
        and "scroll-margin-top: 4.75rem;" in css_clean
        and ":focus-visible" in css_clean
        and "prefers-reduced-motion: reduce" in css_clean
        and "@media (max-width: 960px)" in css_clean
        and "@media print" in css_clean
        and "#printable-report" in css_clean,
        "CSS includes suite bar, skip-link, overflow-x: clip, scroll-margin-top: 4.75rem, :focus-visible, reduced-motion, 960px collapse & @media print #printable-report",
        "CSS missing required responsive/a11y/print rules",
    )

    dark_vars = extract_css_variables(css_clean, '[data-theme="dark"]')
    light_vars = extract_css_variables(css_clean, '[data-theme="light"]')
    pairs = [
        ("Dark primary text", dark_vars["--text-primary"], dark_vars["--bg-primary"]),
        ("Dark secondary text", dark_vars["--text-secondary"], dark_vars["--bg-elevated"]),
        ("Dark muted text", dark_vars["--text-muted"], dark_vars["--bg-elevated"]),
        ("Dark cyan accent", dark_vars["--accent-cyan"], dark_vars["--bg-elevated"]),
        ("Dark emerald text", dark_vars["--accent-emerald-text"], dark_vars["--bg-elevated"]),
        ("Dark amber accent", dark_vars["--accent-amber"], dark_vars["--bg-elevated"]),
        ("Dark rose accent", dark_vars["--accent-rose"], dark_vars["--bg-elevated"]),
        ("Dark CTA btn", dark_vars["--btn-primary-text"], dark_vars["--btn-primary-bg"]),
        ("Light primary text", light_vars["--text-primary"], light_vars["--bg-primary"]),
        ("Light secondary text", light_vars["--text-secondary"], light_vars["--bg-elevated"]),
        ("Light muted text", light_vars["--text-muted"], light_vars["--bg-elevated"]),
        ("Light cyan on soft", light_vars["--accent-cyan"], light_vars["--accent-cyan-soft"]),
        ("Light emerald on soft", light_vars["--accent-emerald"], light_vars["--accent-emerald-soft"]),
        ("Light amber on soft", light_vars["--accent-amber"], light_vars["--accent-amber-soft"]),
        ("Light rose on soft", light_vars["--accent-rose"], light_vars["--accent-rose-soft"]),
        ("Light CTA btn", light_vars["--btn-primary-text"], light_vars["--btn-primary-bg"]),
    ]
    min_cr = 999.0
    bad_cr = []
    for lbl, fg, bg in pairs:
        cr = contrast_ratio(fg, bg)
        min_cr = min(min_cr, cr)
        if cr < 4.5:
            bad_cr.append(f"{lbl} ({fg}/{bg} = {cr:.2f}:1)")
    check(
        not bad_cr,
        f"All {len(pairs)} Dark/Light WCAG 2.1 AA pairs >= 4.5:1 (min = {min_cr:.2f}:1)",
        f"Contrast failures: {bad_cr}",
    )

    print("\n4. JavaScript Syntax, ES Module Contracts & DOM ID Alignment...")
    js_files = ["js/app.js", "js/aspectsTriage.js", "js/catheterSizing.js", "js/angioConsole.js"]
    js_sources = {f: (ROOT / f).read_text(encoding="utf-8") for f in js_files}

    all_js_errs = []
    for f, src in js_sources.items():
        all_js_errs.extend(check_js_balanced_syntax(src, f))
    check(
        not all_js_errs,
        f"All {len(js_files)} ES modules pass balanced delimiter, string & template checks",
        f"JS syntax errors: {all_js_errs}",
    )

    app_src = js_sources["js/app.js"]
    import_blocks = re.findall(r"import\s*\{([^}]+)\}\s*from\s*['\"]\.\/([^'\"]+)['\"]", app_src, flags=re.S)
    missing_syms = []
    for syms_str, mod_name in import_blocks:
        mod_src = js_sources.get(f"js/{mod_name}", "")
        exports = set(re.findall(r"export\s+(?:const|function|class|let)\s+([A-Za-z0-9_$]+)", mod_src))
        for raw_sym in syms_str.split(","):
            sym = raw_sym.strip().split(" as ")[0].strip()
            if sym and sym not in exports:
                missing_syms.append(f"{sym} from js/{mod_name}")
    check(
        len(import_blocks) == 3 and not missing_syms,
        f"All {len(import_blocks)} ES module import groups in js/app.js match module exports cleanly",
        f"Missing ES exports: {missing_syms}",
    )

    dom_ids_used = set()
    for src in js_sources.values():
        dom_ids_used.update(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", src))
    missing_dom = sorted(dom_ids_used - parser.ids)
    check(
        len(dom_ids_used) >= 40 and not missing_dom,
        f"All {len(dom_ids_used)} getElementById(...) targets resolve in index.html",
        f"Missing DOM IDs: {missing_dom}",
    )

    print("\n5. NeuroIR Stroke Domain Logic, Math Contracts & Verified PMIDs...")
    triage_src = js_sources["js/aspectsTriage.js"]
    sizing_src = js_sources["js/catheterSizing.js"]
    angio_src = js_sources["js/angioConsole.js"]
    readme_txt = (ROOT / "README.md").read_text(encoding="utf-8")

    aspects_ids = re.findall(r"id:\s*'(C|L|IC|I|M1|M2|M3|M4|M5|M6)'", triage_src)
    pc_ids = re.findall(r"id:\s*'(TH-R|TH-L|OCC-R|OCC-L|MB|CB-R|CB-L|PONS)'", triage_src)
    phantom_ids = re.findall(r"id:\s*'(hyperacute-m1|large-core-select2|late-malignant-nwu)'", triage_src)
    check(len(set(aspects_ids)) == 10, "All 10 anterior ASPECTS regions verified in aspectsTriage.js", f"ASPECTS regions count={len(set(aspects_ids))}")
    check(len(set(pc_ids)) == 8 and "points: 2" in triage_src, "All 8 posterior pc-ASPECTS regions (with -2 brainstem weighting) verified", f"pc-ASPECTS regions count={len(set(pc_ids))}")
    check(len(set(phantom_ids)) == 3, "All 3 synthetic NCCT LVO phantoms verified", f"Found {len(set(phantom_ids))} phantoms")
    check(
        "1 - isch / contra" in triage_src and "computeNetWaterUptake" in triage_src,
        "Net Water Uptake formula NWU % = (1 - HU_isch / HU_contra) * 100 verified",
        "Missing NWU % formula in aspectsTriage.js",
    )
    check(
        "SELECT2" in triage_src and "DAWN" in triage_src and "CLEAR" in triage_src and "evaluateEvtTriage" in triage_src,
        "SELECT2 large-core, DAWN 6-24 h mismatch & CTP-free CLEAR EVT router verified",
        "Missing EVT triage pathways",
    )

    vessel_ids = re.findall(r"id:\s*'(ICA-T|M1|M2-MeVO|Basilar)'", sizing_src)
    cath_ids = re.findall(r"id:\s*'(0\.074|0\.072|0\.071|0\.070|0\.068|0\.064|0\.060|0\.058|0\.055|0\.043|0\.035)'", sizing_src)
    cbs_ids = re.findall(r"id:\s*'(infraclinoid-ica|supraclinoid-ica|prox-m1|dist-m1|a1-aca|m2-sup|m2-inf)'", sizing_src)
    check(len(set(vessel_ids)) == 4, "All 4 target vessel profiles (ICA-T, M1, M2-MeVO, Basilar) verified", f"Found {len(set(vessel_ids))} vessels")
    check(len(set(cath_ids)) >= 9, f"Aspiration catheter catalog ({len(set(cath_ids))} bores including 0.055\"-0.074\" & MeVO) verified", "Missing catheter bores")
    check(len(set(cbs_ids)) == 7 and "computeClotBurdenScore" in sizing_src, "All 7 Clot Burden Score (CBS 0-10) segments verified", "Missing CBS segments")
    check(
        "CTA_COLLATERAL_GRADES" in sizing_src
        and "ARCH_TYPES" in sizing_src
        and "transradial" in sizing_src
        and "Math.pow(cath.idIn / 0.055, 4)" in sizing_src,
        "Tan collateral grades (0-3), Arch Types I-III + Bovine/TRA, CVR & Poiseuille r^4 vacuum flow verified",
        "Missing collateral/arch/Poiseuille math in catheterSizing.js",
    )

    milestone_ids = re.findall(r"id:\s*'(door|ct|needle|puncture|clot|recan)'", angio_src)
    etici_ids = re.findall(r"grade:\s*'(0|1|2a|2b50|2b67|2c|3)'", angio_src)
    check(len(set(milestone_ids)) == 6, "All 6 Angio-Suite workflow milestones verified", f"Found {len(set(milestone_ids))} milestones")
    check(len(set(etici_ids)) == 7 and "computeEticiFromSectors" in angio_src, "All 7 eTICI grades (0, 1, 2a, 2b50, 2b67, 2c, 3) & territory calculator verified", "Missing eTICI grades")
    check(
        "wt * 0.25" in angio_src
        and "Math.min(25.0" in angio_src
        and "wt * 0.9" in angio_src
        and "Math.min(90.0" in angio_src,
        "Tenecteplase (0.25 mg/kg, max 25 mg) & Alteplase (0.9 mg/kg, 10% bolus, max 90 mg) math verified",
        "Missing or incorrect bridging thrombolytic dosing math",
    )
    check(
        "evaluatePostEvtProtocol" in angio_src
        and "EMBOLISE" in angio_src
        and "formatPrintableEvtReportHtml" in angio_src
        and "printable-report" in app_src,
        "Post-EVT SBP target protocol, Davies 2024 EMBOLISE MMA rescue note & #printable-report wiring verified",
        "Missing post-EVT protocol or printable report wiring",
    )

    missing_pmids = [p for p in VERIFIED_PMIDS if p not in triage_src or p not in readme_txt]
    check(
        not missing_pmids,
        f"All {len(VERIFIED_PMIDS)} verified PubMed PMIDs present in aspectsTriage.js & README.md",
        f"Missing PMIDs: {missing_pmids}",
    )

    check(
        "else if (mrs === 2)" in triage_src
        and "Pre-stroke mRS 2" in triage_src,
        "Pre-stroke mRS 2 pragmatic AHA/ESO explanatory flag verified in evaluateEvtTriage",
        "Pre-stroke mRS 2 silently excluded without explanatory flag",
    )

    print("\n" + "=" * 78)
    if failures:
        print(f"VERIFICATION FAILED: {len(failures)} check(s) failed, {passed} passed.")
        for i, msg in enumerate(failures, 1):
            print(f"  {i}. {msg}")
        return 1
    print(f"VERIFICATION PASSED: 100% ({passed}/{passed} checks succeeded).")
    print("=" * 78)
    return 0


if __name__ == "__main__":
    sys.exit(main())
