# OpenNeuroIR-Stroke — Acute Stroke EVT Triage, Catheter Sizing & Angio Console

[![Verify & Deploy OpenNeuroIR-Stroke to GitHub Pages](https://github.com/prazg/open-neuroir-stroke/actions/workflows/pages.yml/badge.svg)](https://github.com/prazg/open-neuroir-stroke/actions/workflows/pages.yml)

**Live PWA:** [https://prazg.github.io/open-neuroir-stroke/](https://prazg.github.io/open-neuroir-stroke/)  
Part of the [**prazg.github.io**](https://prazg.github.io/) Open-Science & Clinical AI Observatory suite (`MIT License © 2026 Dr Prajwal Ghimire`).

OpenNeuroIR-Stroke is a **zero-build, zero-PHI, offline-first Progressive Web App (PWA)** designed for acute ischemic stroke triage, neurointerventional angiography suites, and stroke fellowship education. It executes **100% locally in browser memory** with zero external CDNs, zero telemetry, and zero patient data transmission.

---

## Core Clinical Modules (3 Workspace Tabs)

1. **Tab 1 · NCCT ASPECTS / pc-ASPECTS, Net Water Uptake (NWU %) & EVT Triage (`js/aspectsTriage.js`)**
   - **Interactive Dual-Slice SVG Cerebral Map:** Toggleable 10-region **ASPECTS** (*Ganglionic `C, L, IC, I, M1–M3` + Supraganglionic `M4–M6`*, Barber et al. 2000) with radiological `R/L` hemisphere mirroring, plus 8-region / 10-point **pc-ASPECTS** (*Thalami, Occipital, Cerebellum, Midbrain `-2`, Pons `-2`*, Puetz et al. 2008).
   - **Zero-Upload NCCT Viewport & NWU % Calculator:** Browser-local slice loader (`PNG`/`JPEG`/`WebP`) plus **3 calibrated synthetic NCCT LVO phantoms** (*Hyperacute Left M1*, *Subacute Large-Core SELECT2*, *Late-Window High-Edema*) computing hemispheric $\Delta\text{HU}$ and $\text{NWU (\%)} = (1 - \text{HU}_{\text{ischemic}}/\text{HU}_{\text{contralateral}})\times 100$ for hemorrhagic-transformation and malignant-edema risk stratification.
   - **2023–2024 Large-Core & Late-Window EVT Router:** Evaluates Early-Window `< 6 h`, **SELECT2 Large-Core** (`ASPECTS 3–5` or core `>= 50 mL`, `0–24 h`), **DAWN Clinical-Core Mismatch** (`6–24 h`), and **CTP-Free Collateral-Driven CLEAR** (`6–24 h` NCCT + CTA collateral selection for LMIC / resource-stratified centers).

2. **Tab 2 · CTA Collaterals, Clot Burden Score & Catheter / Stent-Retriever Sizing (`js/catheterSizing.js`)**
   - **Tan / Menon CTA Collateral Score (`0–3`)** & **Clot Burden Score (`CBS 0–10`)** across an interactive clickable arterial tree (`Infraclinoid ICA`, `Supraclinoid ICA`, `Proximal M1`, `Distal M1`, `A1`, `M2 Sup/Inf`).
   - **Aortic Arch Tortuosity (`Type I–III`) & Access Planner:** Bovine arch origin detector and **Transfemoral (`TFA`) vs Transradial (`TRA`)** guide strategy with real-time SVG arch geometry.
   - **Target Vessel -> Aspiration Catheter & Stent-Retriever Matcher:** Evaluates `ICA-T` (`3.5 mm`), `M1` (`2.5 mm`), `M2-MeVO` (`1.6 mm`), and `Basilar` (`3.2 mm`) lumens against `0.035"`–`0.074"` aspiration catheters, computing **Catheter-to-Vessel Ratio (`CVR ID/Vessel` & `OD/Vessel`)**, **Hagen–Poiseuille $r^4$ relative vacuum flow**, oversizing dissection guards, and matched stent-retriever diameter/length (`mm`).

3. **Tab 3 · Live Angio-Suite Timer, Territory eTICI Grader, Bridging IVT & Post-EVT Protocol (`js/angioConsole.js`)**
   - **Live Biphasic Angio-Suite Stopwatch & Milestone Stamping:** Tracks `Door -> CT -> Needle -> Puncture -> Clot Contact -> First-Pass Recanalization` and **First-Pass Effect (FPE)**.
   - **Territory-Weighted eTICI Graphical Grader (`0, 1, 2a, 2b50, 2b67, 2c, 3`):** Interactive lateral angiogram SVG wedges computing percentage territory reperfusion and final eTICI score.
   - **Weight-Dosed Bridging Thrombolysis Calculator:** Computes **Tenecteplase** (`0.25 mg/kg`, capped at `25 mg` single bolus) vs **Alteplase** (`0.9 mg/kg`, capped at `90 mg`, `10%` bolus + `90%` infusion).
   - **eTICI-Stratified Post-EVT SBP Protocol & NeuroIR Rescue Notes:** Dynamic post-EVT SBP targets incorporating NWU % and bridging IVT status, plus **Davies et al. 2024 EMBOLISE** (`PMID 39565988`) MMA embolization / cSDH & DAVF anatomical safety guidance and B&W `@media print` **`#printable-report`**.

---

## Verified Peer-Reviewed Literature (10 PMIDs)

1. **PMID 10905241:** Barber PA et al. Validity and reliability of a quantitative computed tomography score in predicting outcome of hyperacute stroke before thrombolytic therapy (ASPECTS). *Lancet*. 2000;355(9216):1670–1674.
2. **PMID 36762865:** Sarraj A et al. (SELECT2 Investigators). Trial of Endovascular Thrombectomy for Large Ischemic Strokes. *N Engl J Med*. 2023;388(14):1259–1271.
3. **PMID 29129157:** Nogueira RG et al. (DAWN Trial Investigators). Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct. *N Engl J Med*. 2018;378(1):11–21.
4. **PMID 39565988:** Davies JM et al. (EMBOLISE Investigators). Adjunctive Middle Meningeal Artery Embolization for Subdural Hematoma. *N Engl J Med*. 2024;391(20):1890–1900.
5. **PMID 18617663:** Puetz V et al. Extent of hypoattenuation on CT angiography source images predicts functional outcome in patients with basilar artery occlusion (pc-ASPECTS). *Stroke*. 2008;39(9):2485–2490.
6. **PMID 19147716:** Tan IYL et al. CT angiography clot burden score and collateral score: correlation with clinical and radiologic outcomes in acute middle cerebral artery infarct. *AJNR Am J Neuroradiol*. 2009;30(3):525–531.
7. **PMID 30194109:** Liebeskind DS et al. (HERMES Collaborators). eTICI reperfusion: defining success in endovascular stroke therapy. *J Neurointerv Surg*. 2019;11(5):433–438.
8. **PMID 34747975:** Nguyen TN et al. (CLEAR Investigators). Noncontrast Computed Tomography vs Computed Tomography Perfusion or Magnetic Resonance Imaging Selection in Late Presentation of Stroke With Large-Vessel Occlusion. *JAMA Neurol*. 2022;79(1):22–31.
9. **PMID 35779553:** Menon BK et al. (AcT Trial Investigators). Intravenous tenecteplase compared with alteplase for acute ischaemic stroke in Canada (AcT). *Lancet*. 2022;400(10347):161–169.
10. **PMID 36414425:** Broocks G et al. (I-LAST Study). Association Between Net Water Uptake and Functional Outcome in Patients With Low ASPECTS Brain Lesions. *Neurology*. 2023;100(9):e954–e963.

---

## Verification Gate & Local Preview

Run the zero-dependency Python 3.12 verification suite locally:

```bash
python tests/verify_open_neuroir_stroke.py
python -m http.server 8080
```

## Non-SaMD & Zero-PHI Notice

OpenNeuroIR-Stroke is provided strictly for **medical education, clinical workflow simulation, algorithmic reference, and open scientific research (Non-SaMD)**. It is **not** an FDA/CE-cleared Software as a Medical Device and must not replace institutional stroke team judgment or validated PACS/DICOM diagnostic workstations. All computations run locally in browser memory with zero PHI upload or retention.
