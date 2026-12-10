/**
 * Main Application Controller for OpenNeuroIR-Stroke
 * Wires Tab 1 (NCCT ASPECTS/pc-ASPECTS, NWU %, Synthetic/Local NCCT, EVT Triage),
 * Tab 2 (CTA Collaterals, CBS, Arch Access, Catheter Sizing & Stent-Retriever Matcher),
 * Tab 3 (Live Angio-Suite Timer, Territory eTICI Grader, Bridging IVT & Post-EVT Protocol),
 * plus Theme Switcher, Verified Evidence Band, Service Worker & #printable-report.
 */

import {
  ASPECTS_REGIONS,
  CLINICAL_REFERENCES,
  NCCT_PHANTOMS,
  PC_ASPECTS_REGIONS,
  computeAspectsScore,
  computeNetWaterUptake,
  evaluateEvtTriage,
  renderAspectsSvg,
  renderNcctPhantomCanvas,
  renderUploadedNcctCanvas,
  sampleNcctPhantomAt
} from './aspectsTriage.js';
import {
  ASPIRATION_CATHETERS,
  CBS_SEGMENTS,
  CTA_COLLATERAL_GRADES,
  TARGET_VESSELS,
  computeCatheterSizing,
  computeClotBurdenScore,
  evaluateArchAndAccess,
  renderArchAndCatheterSvg,
  renderCbsArterialSvg
} from './catheterSizing.js';
import {
  ETICI_TERRITORIES,
  computeBridgingThrombolysis,
  computeEticiFromSectors,
  evaluateAngioTimings,
  evaluatePostEvtProtocol,
  formatMmSs,
  formatPrintableEvtReportHtml,
  getPresetSectorsForEtici,
  renderEticiTerritorySvg
} from './angioConsole.js';

const THEME_KEY = 'open-neuroir-stroke.v1.theme';

const state = {
  theme: 'dark',
  activeTab: '1',
  // Tab 1 state
  selectedPhantomId: NCCT_PHANTOMS[0].id,
  uploadedImg: null,
  roiProbe: null,
  aspectsMode: 'aspects',
  laterality: 'left',
  involvedAspects: [...NCCT_PHANTOMS[0].involvedRegions],
  nwuPct: 4.2,
  // Tab 2 state
  collateralGrade: 2,
  occludedCbsIds: ['prox-m1', 'dist-m1'],
  // Tab 3 state
  eticiSectors: ['lsa', 'm1-ant', 'm2-rol', 'm3-par', 'm4-temp'],
  eticiMinimalTrickle: false,
  timerRunning: false,
  timerElapsedSec: 0,
  timerIntervalId: null,
  stampStepIdx: 0
};

function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   Theme & Tab Navigation
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-toggle-label');
  const icon = document.getElementById('theme-toggle-icon');
  if (btn) {
    const isLight = state.theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Switch to dark obsidian theme' : 'Switch to light ivory-slate theme');
    if (label) label.textContent = isLight ? 'Dark Theme' : 'Light Theme';
    if (icon) {
      icon.innerHTML = isLight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>';
    }
  }
  try {
    window.localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore restricted storage
  }
}

function switchTab(tabNum) {
  state.activeTab = String(tabNum);
  for (let i = 1; i <= 3; i += 1) {
    const btn = document.getElementById(`tab-btn-${i}`);
    const panel = document.getElementById(`tab-panel-${i}`);
    const active = String(i) === state.activeTab;
    if (btn) btn.setAttribute('aria-selected', String(active));
    if (panel) panel.hidden = !active;
  }
}

/* ==========================================================================
   Tab 1: NCCT ASPECTS / pc-ASPECTS, NWU %, Phantoms & EVT Router
   ========================================================================== */
function renderPhantomGrid() {
  const grid = document.getElementById('ncct-phantom-grid');
  grid.innerHTML = NCCT_PHANTOMS.map(
    (p) => `
      <button type="button" class="preset-chip" data-phantom-id="${esc(p.id)}" aria-pressed="${String(!state.uploadedImg && p.id === state.selectedPhantomId)}">
        <span class="preset-chip-title">${esc(p.name)}</span>
        <span class="preset-chip-meta">${esc(p.meta)}</span>
      </button>
    `
  ).join('');
}

function loadNcctPhantom(phantomId) {
  const p = NCCT_PHANTOMS.find((item) => item.id === phantomId) || NCCT_PHANTOMS[0];
  state.selectedPhantomId = p.id;
  state.uploadedImg = null;
  state.roiProbe = null;
  state.aspectsMode = p.mode;
  state.laterality = p.laterality;
  state.involvedAspects = [...p.involvedRegions];

  document.getElementById('aspects-mode-select').value = p.mode;
  document.getElementById('aspects-side-select').value = p.laterality;
  document.getElementById('nwu-hu-isch').value = String(p.huIschemic);
  document.getElementById('nwu-hu-contra').value = String(p.huContralateral);
  document.getElementById('triage-lkw-input').value = String(p.lkwHours);
  document.getElementById('triage-age-input').value = String(p.age);
  document.getElementById('triage-nihss-input').value = String(p.nihss);
  document.getElementById('triage-mrs-select').value = String(p.mrs);
  document.getElementById('triage-occlusion-select').value = p.occlusion;
  document.getElementById('triage-core-input').value = String(p.coreMl);
  document.getElementById('ncct-probe-readout').textContent = `Loaded calibrated phantom: ${p.name}. Click canvas to sample ROI HU.`;

  renderPhantomGrid();
  updateTab1All();
}

function renderAspectsWorkspace() {
  const res = computeAspectsScore(state.aspectsMode, state.involvedAspects);
  document.getElementById('aspects-score-val').textContent = `${res.score} / 10`;
  document.getElementById('aspects-svg-container').innerHTML = renderAspectsSvg(state.aspectsMode, state.laterality, state.involvedAspects);

  const catalog = state.aspectsMode === 'pc-aspects' ? PC_ASPECTS_REGIONS : ASPECTS_REGIONS;
  const activeSet = new Set(state.involvedAspects);
  document.getElementById('aspects-region-chips').innerHTML = catalog
    .map(
      (r) => `
      <button type="button" class="preset-chip preset-chip--danger" data-aspects-chip="${esc(r.id)}" aria-pressed="${String(activeSet.has(r.id))}">
        <span class="preset-chip-title">${esc(r.id)} (-${r.points})</span>
        <span class="preset-chip-meta">${esc(r.name)}</span>
      </button>
    `
    )
    .join('');

  const banner = document.getElementById('aspects-tier-banner');
  banner.className = `alert-box alert-box--${res.tierClass}`;
  banner.innerHTML = `<strong>${esc(res.tier)}</strong> — Involved regions: ${esc(res.involvedLabels.join(', ') || 'None (10/10 intact)')}`;
  return res;
}

function updateNcctAndNwu() {
  const canvas = document.getElementById('ncct-canvas');
  const windowPreset = document.getElementById('ncct-window-select').value;
  if (state.uploadedImg) {
    renderUploadedNcctCanvas(canvas, state.uploadedImg);
  } else {
    const p = NCCT_PHANTOMS.find((item) => item.id === state.selectedPhantomId) || NCCT_PHANTOMS[0];
    renderNcctPhantomCanvas(canvas, p, state.roiProbe, windowPreset);
  }

  const nwu = computeNetWaterUptake(
    parseFloat(document.getElementById('nwu-hu-isch').value),
    parseFloat(document.getElementById('nwu-hu-contra').value)
  );
  state.nwuPct = nwu.nwuPct;

  document.getElementById('nwu-delta-val').textContent = `${nwu.deltaHu} HU`;
  document.getElementById('nwu-pct-val').textContent = `${nwu.nwuPct}%`;
  document.getElementById('nwu-risk-val').textContent = nwu.riskTier;

  const box = document.getElementById('nwu-alert-box');
  box.className = `alert-box alert-box--${nwu.riskClass}`;
  box.textContent = nwu.clinicalNote;
  return nwu;
}

function updateEvtTriageUi() {
  const aspects = computeAspectsScore(state.aspectsMode, state.involvedAspects);
  const triage = evaluateEvtTriage({
    mode: state.aspectsMode,
    score: aspects.score,
    lkwHours: parseFloat(document.getElementById('triage-lkw-input').value) || 0,
    age: parseInt(document.getElementById('triage-age-input').value, 10) || 68,
    nihss: parseInt(document.getElementById('triage-nihss-input').value, 10) || 0,
    mrs: parseInt(document.getElementById('triage-mrs-select').value, 10) || 0,
    occlusion: document.getElementById('triage-occlusion-select').value,
    perfusionMode: document.getElementById('triage-perfusion-select').value,
    coreMl: parseFloat(document.getElementById('triage-core-input').value) || 0,
    collateralScore: state.collateralGrade,
    nwuPct: state.nwuPct
  });

  const banner = document.getElementById('triage-result-banner');
  banner.className = `alert-box alert-box--${triage.statusClass}`;
  document.getElementById('triage-status-title').textContent = triage.status;
  document.getElementById('triage-pathway-badge').textContent = triage.pathway;
  document.getElementById('triage-summary-text').textContent = triage.summary;
  const items = [...triage.actions, ...triage.flags.map((f) => `Alert: ${f}`)];
  document.getElementById('triage-actions-list').innerHTML = items.map((i) => `<li class="check-item">${esc(i)}</li>`).join('');
  return triage;
}

function updateTab1All() {
  const aspects = renderAspectsWorkspace();
  const nwu = updateNcctAndNwu();
  const triage = updateEvtTriageUi();
  updateTab3PostEvtOnly();
  return { aspects, nwu, triage };
}

/* ==========================================================================
   Tab 2: CTA Collaterals, CBS, Arch Tortuosity & Catheter Sizing
   ========================================================================== */
function populateCatheterSelect() {
  const sel = document.getElementById('catheter-id-select');
  sel.innerHTML = ASPIRATION_CATHETERS.map(
    (c) => `<option value="${esc(c.id)}">${esc(c.label)} (${esc(c.tier)})</option>`
  ).join('');
  sel.value = '0.068';
}

function updateTab2All() {
  const gradeMeta = CTA_COLLATERAL_GRADES.find((g) => g.grade === state.collateralGrade) || CTA_COLLATERAL_GRADES[2];
  const collBox = document.getElementById('collateral-alert-box');
  collBox.className = `alert-box alert-box--${gradeMeta.badgeClass}`;
  collBox.innerHTML = `<strong>${esc(gradeMeta.label)} (${esc(gradeMeta.prognosis)})</strong> — ${esc(gradeMeta.summary)}`;

  const cbs = computeClotBurdenScore(state.occludedCbsIds);
  document.getElementById('cbs-score-badge').textContent = `${cbs.cbs} / 10`;
  document.getElementById('cbs-svg-container').innerHTML = renderCbsArterialSvg(state.occludedCbsIds);

  const activeSet = new Set(state.occludedCbsIds);
  document.getElementById('cbs-segment-checks').innerHTML = CBS_SEGMENTS.map(
    (seg) => `
      <button type="button" class="preset-chip preset-chip--danger" data-cbs-chip="${esc(seg.id)}" aria-pressed="${String(activeSet.has(seg.id))}">
        <span class="preset-chip-title">${esc(seg.label)}</span>
        <span class="preset-chip-meta">Subtract ${seg.points} pt if occluded</span>
      </button>
    `
  ).join('');

  const cbsBox = document.getElementById('cbs-alert-box');
  cbsBox.className = `alert-box alert-box--${cbs.burdenClass}`;
  cbsBox.innerHTML = `<strong>${esc(cbs.burdenTier)}</strong> — ${esc(cbs.strategyHint)}`;

  const vesselId = document.getElementById('vessel-target-select').value;
  const vesselDiam = parseFloat(document.getElementById('vessel-diam-range').value) || 2.5;
  document.getElementById('vessel-diam-label').textContent = `${vesselDiam.toFixed(1)} mm`;

  const archInfo = evaluateArchAndAccess({
    archType: document.getElementById('arch-type-select').value,
    isBovine: document.getElementById('arch-bovine-check').checked,
    accessRoute: document.getElementById('access-route-select').value,
    targetSide: state.laterality,
    vesselId
  });
  const archBox = document.getElementById('arch-alert-box');
  archBox.className = `alert-box alert-box--${archInfo.complexityClass}`;
  archBox.innerHTML = `<strong>${esc(archInfo.complexity)}</strong> (${esc(archInfo.dropRule)}): ${esc(archInfo.recommendation)}`;

  const cathId = document.getElementById('catheter-id-select').value;
  const sizing = computeCatheterSizing({ vesselId, vesselDiameterMm: vesselDiam, catheterId: cathId, cbs: cbs.cbs });
  document.getElementById('sizing-cvr-val').textContent = String(sizing.cvrId);
  document.getElementById('sizing-od-val').textContent = String(sizing.cvrOd);
  document.getElementById('sizing-flow-val').textContent = `${sizing.relativeFlowVs055}x`;
  document.getElementById('sizing-sr-val').textContent = sizing.srSize;

  document.getElementById('arch-catheter-svg-container').innerHTML = renderArchAndCatheterSvg(archInfo, sizing);
  const sizingBox = document.getElementById('sizing-alert-box');
  sizingBox.className = `alert-box alert-box--${sizing.matchClass}`;
  sizingBox.innerHTML = `
    <strong>${esc(sizing.matchStatus)}</strong>
    <div style="margin-top:0.25rem;">${esc(sizing.vacuumNote)}</div>
    <div style="margin-top:0.25rem;"><strong>Technique &amp; Hardware:</strong> ${esc(sizing.technique)} · Guide: ${esc(sizing.guideMin)} · Microcatheter: ${esc(sizing.microcatheter)}</div>
  `;

  return { cbs, archInfo, sizing };
}

/* ==========================================================================
   Tab 3: Live Angio-Suite Timer, Territory eTICI, Bridging IVT & Post-EVT
   ========================================================================== */
function updateTimerClockUi() {
  document.getElementById('angio-live-clock').textContent = formatMmSs(state.timerElapsedSec);
  const btn = document.getElementById('timer-start-btn');
  btn.textContent = state.timerRunning ? 'Pause Clock' : 'Start Clock';
}

function getMilestonesSecFromInputs() {
  return {
    door: 0,
    ct: (parseFloat(document.getElementById('ms-ct-min').value) || 0) * 60,
    needle: (parseFloat(document.getElementById('ms-needle-min').value) || 0) * 60,
    puncture: (parseFloat(document.getElementById('ms-puncture-min').value) || 0) * 60,
    clot: (parseFloat(document.getElementById('ms-clot-min').value) || 0) * 60,
    recan: (parseFloat(document.getElementById('ms-recan-min').value) || 0) * 60
  };
}

function updateTab3PostEvtOnly() {
  const etici = computeEticiFromSectors(state.eticiSectors, state.eticiMinimalTrickle);
  const ivtEligible = document.getElementById('ivt-eligible-check').checked;
  const bridging = computeBridgingThrombolysis({
    weightKg: parseFloat(document.getElementById('ivt-weight-input').value) || 76,
    agent: document.getElementById('ivt-agent-select').value,
    eligible: ivtEligible
  });

  const ivtBox = document.getElementById('ivt-dosing-box');
  ivtBox.className = `alert-box alert-box--${bridging.eligible ? 'cyan' : 'warn'}`;
  ivtBox.innerHTML = `<strong>${esc(bridging.regimenLabel)}</strong><div style="margin-top:0.25rem;">${esc(bridging.dosingSummary)}</div>`;

  const postEvt = evaluatePostEvtProtocol({
    eticiGrade: etici.grade,
    nwuPct: state.nwuPct,
    ivtGiven: ivtEligible
  });
  const sbpBox = document.getElementById('post-evt-sbp-box');
  sbpBox.className = `alert-box alert-box--${postEvt.urgencyClass}`;
  sbpBox.innerHTML = `<strong>Target Post-EVT SBP: ${esc(postEvt.sbpTarget)}</strong><div style="margin-top:0.25rem;">${esc(postEvt.sbpRationale)}</div>`;

  document.getElementById('post-evt-checklist').innerHTML = postEvt.monitoringItems
    .map((m) => `<li class="check-item">${esc(m)}</li>`)
    .join('');

  return { etici, bridging, postEvt };
}

function updateTab3All() {
  const etici = computeEticiFromSectors(state.eticiSectors, state.eticiMinimalTrickle);
  const badge = document.getElementById('etici-grade-badge');
  badge.className = `badge badge--${etici.badge === 'ok' ? 'emerald' : etici.badge === 'warn' ? 'amber' : etici.badge === 'danger' ? 'rose' : 'cyan'}`;
  badge.textContent = `eTICI ${etici.grade} (${etici.reperfusedPct}%)`;

  document.getElementById('etici-svg-container').innerHTML = renderEticiTerritorySvg(state.eticiSectors, etici.grade);

  const activeSet = new Set(state.eticiSectors);
  document.getElementById('etici-sector-checks').innerHTML = ETICI_TERRITORIES.map(
    (s) => `
      <button type="button" class="preset-chip" data-etici-chip="${esc(s.id)}" aria-pressed="${String(activeSet.has(s.id))}">
        <span class="preset-chip-title">${esc(s.label)}</span>
        <span class="preset-chip-meta">Weight: ${s.weight}%</span>
      </button>
    `
  ).join('');

  const eticiBox = document.getElementById('etici-summary-box');
  eticiBox.className = `alert-box alert-box--${etici.badge}`;
  eticiBox.innerHTML = `<strong>eTICI ${esc(etici.grade)} (${etici.reperfusedPct}% territory):</strong> ${esc(etici.summary)}`;

  const passes = parseInt(document.getElementById('evt-passes-select').value, 10) || 1;
  const timings = evaluateAngioTimings(getMilestonesSecFromInputs(), passes, etici.grade);
  document.getElementById('angio-timing-kpis').innerHTML = `
    <div class="kpi-tile">
      <div class="kpi-tile-label">Door-to-CT</div>
      <div class="kpi-tile-val" style="font-size:0.95rem;">${esc(timings.doorToCt.text)}</div>
    </div>
    <div class="kpi-tile">
      <div class="kpi-tile-label">Door-to-Puncture</div>
      <div class="kpi-tile-val" style="font-size:0.95rem;">${esc(timings.doorToPuncture.text)}</div>
    </div>
    <div class="kpi-tile">
      <div class="kpi-tile-label">Puncture-to-Recan</div>
      <div class="kpi-tile-val" style="font-size:0.95rem;">${esc(timings.punctureToRecan.text)}</div>
    </div>
    <div class="kpi-tile">
      <div class="kpi-tile-label">First-Pass Effect (FPE)</div>
      <div class="kpi-tile-val" style="font-size:0.95rem;">${timings.firstPassEffect ? 'YES (Pass 1 eTICI 2c/3)' : `Pass ${timings.passes} · eTICI ${esc(etici.grade)}`}</div>
    </div>
  `;

  const rest = updateTab3PostEvtOnly();
  return { timings, ...rest };
}

/* ==========================================================================
   References & Printable Report
   ========================================================================== */
function renderReferences() {
  document.getElementById('references-grid').innerHTML = CLINICAL_REFERENCES.map(
    (r, idx) => `
      <article class="ref-card">
        <div><strong>${idx + 1}.</strong> ${esc(r.authors)} <em>${esc(r.title)}</em> ${esc(r.journal)}</div>
        <div style="margin-top:0.25rem; color:var(--text-muted);">${esc(r.note)}</div>
        <div style="margin-top:0.35rem;"><a href="https://pubmed.ncbi.nlm.nih.gov/${esc(r.pmid)}/" target="_blank" rel="noopener noreferrer">PMID ${esc(r.pmid)} ↗</a></div>
      </article>
    `
  ).join('');
}

function printEvtReport() {
  const caseId = document.getElementById('case-id-input').value.trim() || 'EVT-CASE';
  const t1 = updateTab1All();
  const t2 = updateTab2All();
  const t3 = updateTab3All();

  document.getElementById('printable-report').innerHTML = formatPrintableEvtReportHtml({
    caseId,
    aspectsResult: t1.aspects,
    nwuResult: t1.nwu,
    evtTriage: t1.triage,
    collateralGrade: state.collateralGrade,
    cbsResult: t2.cbs,
    archResult: t2.archInfo,
    catheterResult: t2.sizing,
    timingsResult: t3.timings,
    eticiResult: t3.etici,
    bridgingResult: t3.bridging,
    postEvtResult: t3.postEvt
  });
  window.print();
}

/* ==========================================================================
   Initialization & Event Wiring
   ========================================================================== */
function toggleAspectsRegion(regionId) {
  if (!regionId) return;
  const idx = state.involvedAspects.indexOf(regionId);
  if (idx >= 0) state.involvedAspects.splice(idx, 1);
  else state.involvedAspects.push(regionId);
  updateTab1All();
}

function toggleCbsSegment(segId) {
  if (!segId) return;
  const idx = state.occludedCbsIds.indexOf(segId);
  if (idx >= 0) state.occludedCbsIds.splice(idx, 1);
  else state.occludedCbsIds.push(segId);
  updateTab2All();
}

function toggleEticiSector(sectorId) {
  if (!sectorId) return;
  state.eticiMinimalTrickle = false;
  const idx = state.eticiSectors.indexOf(sectorId);
  if (idx >= 0) state.eticiSectors.splice(idx, 1);
  else state.eticiSectors.push(sectorId);
  updateTab3All();
}

function init() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;
  } catch {
    // Ignore restricted storage
  }

  populateCatheterSelect();
  loadNcctPhantom(NCCT_PHANTOMS[0].id);
  updateTab2All();
  updateTab3All();
  updateTimerClockUi();
  renderReferences();
  applyTheme(state.theme);

  // Theme & Print
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('print-report-btn').addEventListener('click', printEvtReport);

  // Tabs
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });
  document.addEventListener('keydown', (ev) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (['1', '2', '3'].includes(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
      switchTab(ev.key);
    }
  });

  // Tab 1 listeners
  document.getElementById('ncct-phantom-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-phantom-id]');
    if (btn) loadNcctPhantom(btn.getAttribute('data-phantom-id'));
  });

  document.getElementById('aspects-clear-btn').addEventListener('click', () => {
    state.involvedAspects = [];
    updateTab1All();
  });

  document.getElementById('aspects-mode-select').addEventListener('change', (e) => {
    state.aspectsMode = e.target.value;
    state.involvedAspects = [];
    if (state.aspectsMode === 'pc-aspects') {
      document.getElementById('triage-occlusion-select').value = 'Basilar';
    } else if (document.getElementById('triage-occlusion-select').value === 'Basilar') {
      document.getElementById('triage-occlusion-select').value = 'M1';
    }
    updateTab1All();
  });

  document.getElementById('aspects-side-select').addEventListener('change', (e) => {
    state.laterality = e.target.value;
    updateTab1All();
    updateTab2All();
  });

  const handleSvgRegionTrigger = (containerId, attrName, toggleFn) => {
    const el = document.getElementById(containerId);
    el.addEventListener('click', (ev) => {
      const target = ev.target.closest(`[${attrName}]`);
      if (target) toggleFn(target.getAttribute(attrName));
    });
    el.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const target = ev.target.closest(`[${attrName}]`);
      if (target) {
        ev.preventDefault();
        toggleFn(target.getAttribute(attrName));
      }
    });
  };

  handleSvgRegionTrigger('aspects-svg-container', 'data-aspects-region', toggleAspectsRegion);
  document.getElementById('aspects-region-chips').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-aspects-chip]');
    if (btn) toggleAspectsRegion(btn.getAttribute('data-aspects-chip'));
  });

  document.getElementById('ncct-window-select').addEventListener('change', updateNcctAndNwu);
  ['nwu-hu-isch', 'nwu-hu-contra'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      updateNcctAndNwu();
      updateEvtTriageUi();
      updateTab3PostEvtOnly();
    });
  });

  document.getElementById('ncct-file-input').addEventListener('change', (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      state.uploadedImg = img;
      URL.revokeObjectURL(url);
      renderPhantomGrid();
      updateNcctAndNwu();
      document.getElementById('ncct-probe-readout').textContent =
        `Local image loaded (${img.width}x${img.height}) in browser RAM only (zero upload). Enter calibrated PACS ROI HU values below for exact NWU %.`;
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      document.getElementById('ncct-probe-readout').textContent = 'Unable to decode selected image locally.';
    };
    img.src = url;
  });

  document.getElementById('ncct-canvas').addEventListener('click', (ev) => {
    const canvas = ev.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const xPx = ((ev.clientX - rect.left) / rect.width) * canvas.width;
    const yPx = ((ev.clientY - rect.top) / rect.height) * canvas.height;
    const normX = xPx / canvas.width;
    const normY = yPx / canvas.height;

    if (state.uploadedImg) {
      const ctx = canvas.getContext('2d');
      const px = ctx.getImageData(Math.round(xPx), Math.round(yPx), 1, 1).data;
      const gray = Math.round((px[0] + px[1] + px[2]) / 3);
      document.getElementById('ncct-probe-readout').textContent =
        `Local Image Probe (${Math.round(xPx)}, ${Math.round(yPx)}): Grayscale intensity ${gray}/255 (use PACS HU ROI fields below for calibrated NWU %).`;
      return;
    }

    const phantom = NCCT_PHANTOMS.find((item) => item.id === state.selectedPhantomId) || NCCT_PHANTOMS[0];
    const sample = sampleNcctPhantomAt(phantom, normX, normY);
    const cxPx = canvas.width / 2;
    state.roiProbe = sample.isIschemicSide ? { xPx, yPx } : { xPx: 2 * cxPx - xPx, yPx };
    document.getElementById('ncct-probe-readout').textContent =
      `Phantom Probe: ${sample.region} -> ${sample.hu.toFixed(1)} HU`;
    if (sample.hu > 15 && sample.hu < 65) {
      if (sample.isIschemicSide) document.getElementById('nwu-hu-isch').value = sample.hu.toFixed(1);
      else document.getElementById('nwu-hu-contra').value = sample.hu.toFixed(1);
    }
    updateNcctAndNwu();
    updateEvtTriageUi();
    updateTab3PostEvtOnly();
  });

  ['triage-lkw-input', 'triage-age-input', 'triage-nihss-input', 'triage-mrs-select', 'triage-occlusion-select', 'triage-perfusion-select', 'triage-core-input'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      if (id === 'triage-occlusion-select') {
        const occ = document.getElementById(id).value;
        const vessel = TARGET_VESSELS.find((v) => v.id === occ);
        if (vessel) {
          document.getElementById('vessel-target-select').value = vessel.id;
          document.getElementById('vessel-diam-range').value = String(vessel.nominalMm);
          document.getElementById('catheter-id-select').value = vessel.defaultCatheterId;
          updateTab2All();
        }
      }
      updateEvtTriageUi();
    });
  });

  document.getElementById('triage-collateral-select').addEventListener('change', (e) => {
    state.collateralGrade = parseInt(e.target.value, 10);
    document.getElementById('collateral-grade-select').value = String(state.collateralGrade);
    updateEvtTriageUi();
    updateTab2All();
  });

  // Tab 2 listeners
  document.getElementById('collateral-grade-select').addEventListener('change', (e) => {
    state.collateralGrade = parseInt(e.target.value, 10);
    document.getElementById('triage-collateral-select').value = String(state.collateralGrade);
    updateTab2All();
    updateEvtTriageUi();
  });

  handleSvgRegionTrigger('cbs-svg-container', 'data-cbs-seg', toggleCbsSegment);
  document.getElementById('cbs-segment-checks').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-cbs-chip]');
    if (btn) toggleCbsSegment(btn.getAttribute('data-cbs-chip'));
  });

  document.getElementById('vessel-target-select').addEventListener('change', (e) => {
    const v = TARGET_VESSELS.find((item) => item.id === e.target.value);
    if (v) {
      document.getElementById('vessel-diam-range').value = String(v.nominalMm);
      document.getElementById('catheter-id-select').value = v.defaultCatheterId;
    }
    updateTab2All();
  });

  ['arch-type-select', 'access-route-select', 'arch-bovine-check', 'vessel-diam-range', 'catheter-id-select'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateTab2All);
  });

  // Tab 3 listeners
  document.getElementById('timer-start-btn').addEventListener('click', () => {
    if (state.timerRunning) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerIntervalId = window.setInterval(() => {
        state.timerElapsedSec += 1;
        updateTimerClockUi();
      }, 1000);
    }
    updateTimerClockUi();
  });

  document.getElementById('timer-stamp-btn').addEventListener('click', () => {
    const fields = ['ms-ct-min', 'ms-needle-min', 'ms-puncture-min', 'ms-clot-min', 'ms-recan-min'];
    const targetId = fields[state.stampStepIdx % fields.length];
    const mins = Math.max(1, Math.round(state.timerElapsedSec / 60));
    document.getElementById(targetId).value = String(mins);
    state.stampStepIdx += 1;
    updateTab3All();
  });

  document.getElementById('timer-demo-btn').addEventListener('click', () => {
    document.getElementById('ms-ct-min').value = '11';
    document.getElementById('ms-needle-min').value = '22';
    document.getElementById('ms-puncture-min').value = '44';
    document.getElementById('ms-clot-min').value = '56';
    document.getElementById('ms-recan-min').value = '67';
    document.getElementById('evt-passes-select').value = '1';
    state.timerElapsedSec = 67 * 60;
    updateTimerClockUi();
    updateTab3All();
  });

  document.getElementById('timer-reset-btn').addEventListener('click', () => {
    if (state.timerIntervalId) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    state.timerRunning = false;
    state.timerElapsedSec = 0;
    state.stampStepIdx = 0;
    ['ms-ct-min', 'ms-needle-min', 'ms-puncture-min', 'ms-clot-min', 'ms-recan-min'].forEach((id) => {
      document.getElementById(id).value = '0';
    });
    updateTimerClockUi();
    updateTab3All();
  });

  ['ms-ct-min', 'ms-needle-min', 'ms-puncture-min', 'ms-clot-min', 'ms-recan-min', 'evt-passes-select'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateTab3All);
  });

  handleSvgRegionTrigger('etici-svg-container', 'data-etici-sector', toggleEticiSector);
  document.getElementById('etici-sector-checks').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-etici-chip]');
    if (btn) toggleEticiSector(btn.getAttribute('data-etici-chip'));
  });

  document.getElementById('etici-preset-row').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-etici-preset]');
    if (!btn) return;
    const preset = getPresetSectorsForEtici(btn.getAttribute('data-etici-preset'));
    state.eticiSectors = [...preset.sectors];
    state.eticiMinimalTrickle = preset.minimalPenetration;
    updateTab3All();
  });

  ['ivt-weight-input', 'ivt-agent-select', 'ivt-eligible-check'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateTab3PostEvtOnly);
  });

  // Register offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(attachSwUpdateToast).catch(() => {
        // Ignore registration errors in restricted sandboxes
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function attachSwUpdateToast(reg) {
  if (!reg) return;
  const showBanner = (worker) => {
    if (document.querySelector('[data-sw-update-toast]')) return;
    const bar = document.createElement('div');
    bar.setAttribute('data-sw-update-toast', '1');
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-live', 'polite');
    bar.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;display:flex;align-items:center;gap:0.6rem;padding:0.65rem 0.9rem;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #38bdf8;box-shadow:0 8px 24px rgba(0,0,0,0.4);font-size:0.84rem;';
    const msg = document.createElement('span');
    msg.textContent = 'New offline update ready.';
    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'Reload';
    reloadBtn.style.cssText = 'padding:0.3rem 0.65rem;border-radius:6px;border:0;background:#38bdf8;color:#061320;font-weight:700;cursor:pointer;';
    reloadBtn.addEventListener('click', () => {
      if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Later';
    dismissBtn.style.cssText = 'padding:0.3rem 0.5rem;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;';
    dismissBtn.addEventListener('click', () => bar.remove());
    bar.append(msg, reloadBtn, dismissBtn);
    document.body.appendChild(bar);
  };
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const nw = reg.installing;
    if (!nw) return;
    nw.addEventListener('statechange', () => {
      if (nw.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(nw);
      }
    });
  });
}
