/**
 * Tab 1 Domain Engine: Zero-Upload NCCT ASPECTS / pc-ASPECTS,
 * Net Water Uptake (NWU %), Synthetic NCCT LVO Phantoms &
 * Large-Core (SELECT2) / Late-Window (DAWN & CTP-Free CLEAR) EVT Triage Router.
 * 100% browser-local, zero external dependencies, zero PHI.
 */

export const CLINICAL_REFERENCES = Object.freeze([
  {
    pmid: '10905241',
    authors: 'Barber PA, Demchuk AM, Zhang J, Buchan AM.',
    title: 'Validity and reliability of a quantitative computed tomography score in predicting outcome of hyperacute stroke before thrombolytic therapy (ASPECTS).',
    journal: 'Lancet. 2000;355(9216):1670-1674.',
    note: 'Foundational 10-point NCCT topographic score across ganglionic and supraganglionic MCA territories.'
  },
  {
    pmid: '36762865',
    authors: 'Sarraj A, Hassan AE, Abraham MG, et al. (SELECT2 Investigators).',
    title: 'Trial of Endovascular Thrombectomy for Large Ischemic Strokes.',
    journal: 'N Engl J Med. 2023;388(14):1259-1271.',
    note: 'Demonstrated EVT efficacy in large-core ICA/M1 strokes (ASPECTS 3-5 or core >= 50 mL) within 24 hours.'
  },
  {
    pmid: '29129157',
    authors: 'Nogueira RG, Jadhav AP, Haussen DC, et al. (DAWN Trial Investigators).',
    title: 'Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct.',
    journal: 'N Engl J Med. 2018;378(1):11-21.',
    note: 'Established clinical-core mismatch EVT eligibility 6-24 h post last known well.'
  },
  {
    pmid: '39565988',
    authors: 'Davies JM, Knopman J, Mokin M, et al. (EMBOLISE Investigators).',
    title: 'Adjunctive Middle Meningeal Artery Embolization for Subdural Hematoma.',
    journal: 'N Engl J Med. 2024;391(20):1890-1900.',
    note: 'Landmark neurointerventional RCT establishing adjunctive MMA embolization to reduce SDH recurrence/reoperation (4.1% vs 11.3%).'
  },
  {
    pmid: '18617663',
    authors: 'Puetz V, Sylaja PN, Coutts SB, Hill MD, et al.',
    title: 'Extent of hypoattenuation on CT angiography source images predicts functional outcome in patients with basilar artery occlusion (pc-ASPECTS).',
    journal: 'Stroke. 2008;39(9):2485-2490.',
    note: '10-point posterior circulation ASPECTS weighting midbrain (-2) and pons (-2) alongside thalami, occipital lobes, and cerebellum.'
  },
  {
    pmid: '19147716',
    authors: 'Tan IYL, Demchuk AM, Hopyan J, et al.',
    title: 'CT angiography clot burden score and collateral score: correlation with clinical and radiologic outcomes in acute middle cerebral artery infarct.',
    journal: 'AJNR Am J Neuroradiol. 2009;30(3):525-531.',
    note: 'Defined 0-10 Clot Burden Score (CBS) and 0-3 CTA Collateral Score governing infarct growth and recanalization.'
  },
  {
    pmid: '30194109',
    authors: 'Liebeskind DS, Bracard S, Guillemin F, et al. (HERMES Collaborators).',
    title: 'eTICI reperfusion: defining success in endovascular stroke therapy.',
    journal: 'J Neurointerv Surg. 2019;11(5):433-438.',
    note: 'Standardized expanded TICI scale (0, 1, 2a, 2b50, 2b67, 2c, 3) linking quantitative territory reperfusion to 90-day mRS.'
  },
  {
    pmid: '34747975',
    authors: 'Nguyen TN, Abdalkader M, Nagel S, et al. (CLEAR Investigators).',
    title: 'Noncontrast Computed Tomography vs Computed Tomography Perfusion or Magnetic Resonance Imaging Selection in Late Presentation of Stroke With Large-Vessel Occlusion.',
    journal: 'JAMA Neurol. 2022;79(1):22-31.',
    note: 'Validated NCCT + CTA collateral selection in 6-24 h late-window EVT for resource-stratified and LMIC angio centers.'
  },
  {
    pmid: '35779553',
    authors: 'Menon BK, Buck BH, Singh N, et al. (AcT Trial Investigators).',
    title: 'Intravenous tenecteplase compared with alteplase for acute ischaemic stroke in Canada (AcT).',
    journal: 'Lancet. 2022;400(10347):161-169.',
    note: 'Confirmed non-inferiority of single-bolus Tenecteplase 0.25 mg/kg (max 25 mg) vs Alteplase 0.9 mg/kg for acute ischemic stroke.'
  },
  {
    pmid: '36414425',
    authors: 'Broocks G, Meyer L, Elsayed S, et al. (I-LAST Study).',
    title: 'Association Between Net Water Uptake and Functional Outcome in Patients With Low ASPECTS Brain Lesions.',
    journal: 'Neurology. 2023;100(9):e954-e963.',
    note: 'Quantified Net Water Uptake NWU % = (1 - HU_ischemic / HU_contralateral) * 100 as an imaging biomarker of edema progression and hemorrhagic risk.'
  }
]);

export const ASPECTS_REGIONS = Object.freeze([
  { id: 'C', name: 'Caudate Head', level: 'ganglionic', points: 1, territory: 'Lenticulostriate / Deep' },
  { id: 'L', name: 'Lentiform Nucleus', level: 'ganglionic', points: 1, territory: 'Putamen & Globus Pallidus' },
  { id: 'IC', name: 'Internal Capsule (Post Limb)', level: 'ganglionic', points: 1, territory: 'Corticospinal Tract' },
  { id: 'I', name: 'Insular Ribbon', level: 'ganglionic', points: 1, territory: 'M2 Insular Cortex' },
  { id: 'M1', name: 'M1 Anterior MCA Cortex', level: 'ganglionic', points: 1, territory: 'Frontal Operculum' },
  { id: 'M2', name: 'M2 Lateral MCA Cortex', level: 'ganglionic', points: 1, territory: 'Anterior Temporal / Sylvian' },
  { id: 'M3', name: 'M3 Posterior MCA Cortex', level: 'ganglionic', points: 1, territory: 'Posterior Temporal' },
  { id: 'M4', name: 'M4 Ant Supraganglionic', level: 'supraganglionic', points: 1, territory: 'Superior Frontal MCA' },
  { id: 'M5', name: 'M5 Lat Supraganglionic', level: 'supraganglionic', points: 1, territory: 'Rolandic / Parietal Operculum' },
  { id: 'M6', name: 'M6 Post Supraganglionic', level: 'supraganglionic', points: 1, territory: 'Posterior Parietal MCA' }
]);

export const PC_ASPECTS_REGIONS = Object.freeze([
  { id: 'TH-R', name: 'Right Thalamus', level: 'rostral', points: 1, territory: 'PCA Perforators (R)' },
  { id: 'TH-L', name: 'Left Thalamus', level: 'rostral', points: 1, territory: 'PCA Perforators (L)' },
  { id: 'OCC-R', name: 'Right Occipital Lobe', level: 'rostral', points: 1, territory: 'P2/P3 Cortical (R)' },
  { id: 'OCC-L', name: 'Left Occipital Lobe', level: 'rostral', points: 1, territory: 'P2/P3 Cortical (L)' },
  { id: 'MB', name: 'Midbrain', level: 'rostral', points: 2, territory: 'Top of Basilar (-2 pts)' },
  { id: 'CB-R', name: 'Right Cerebellum', level: 'caudal', points: 1, territory: 'SCA / AICA / PICA (R)' },
  { id: 'CB-L', name: 'Left Cerebellum', level: 'caudal', points: 1, territory: 'SCA / AICA / PICA (L)' },
  { id: 'PONS', name: 'Pons', level: 'caudal', points: 2, territory: 'Basilar Pontine Perforators (-2 pts)' }
]);

export const NCCT_PHANTOMS = Object.freeze([
  {
    id: 'hyperacute-m1',
    name: 'Hyperacute Left M1 LVO (2.5 h)',
    meta: 'ASPECTS 9 · NWU 4.2% · Hyperdense M1 Sign',
    laterality: 'left',
    mode: 'aspects',
    involvedRegions: ['I'],
    huIschemic: 34.5,
    huContralateral: 36.0,
    lkwHours: 2.5,
    nihss: 16,
    age: 66,
    mrs: 0,
    occlusion: 'M1',
    coreMl: 14,
    hypodenseAreas: ['I'],
    hyperdenseM1: true
  },
  {
    id: 'large-core-select2',
    name: 'Subacute Large-Core Right M1/ICA-T (9.5 h)',
    meta: 'ASPECTS 4 · NWU 11.8% · SELECT2 Core >= 50 mL',
    laterality: 'right',
    mode: 'aspects',
    involvedRegions: ['C', 'L', 'I', 'M1', 'M2', 'M5'],
    huIschemic: 31.3,
    huContralateral: 35.5,
    lkwHours: 9.5,
    nihss: 19,
    age: 68,
    mrs: 1,
    occlusion: 'ICA-T',
    coreMl: 78,
    hypodenseAreas: ['C', 'L', 'I', 'M1', 'M2', 'M5'],
    hyperdenseM1: true
  },
  {
    id: 'late-malignant-nwu',
    name: 'Late-Window High-Edema Left MCA (18 h)',
    meta: 'ASPECTS 3 · NWU 17.6% · High Edema / sICH Alert',
    laterality: 'left',
    mode: 'aspects',
    involvedRegions: ['C', 'L', 'IC', 'I', 'M1', 'M2', 'M4'],
    huIschemic: 28.5,
    huContralateral: 34.6,
    lkwHours: 18.0,
    nihss: 22,
    age: 74,
    mrs: 1,
    occlusion: 'M1',
    coreMl: 108,
    hypodenseAreas: ['C', 'L', 'IC', 'I', 'M1', 'M2', 'M4'],
    hyperdenseM1: false
  }
]);

export function computeAspectsScore(mode = 'aspects', involvedIds = []) {
  const catalog = mode === 'pc-aspects' ? PC_ASPECTS_REGIONS : ASPECTS_REGIONS;
  const activeSet = new Set(involvedIds);
  let deducted = 0;
  const involvedLabels = [];
  for (const reg of catalog) {
    if (activeSet.has(reg.id)) {
      deducted += reg.points;
      involvedLabels.push(`${reg.id} (-${reg.points})`);
    }
  }
  const score = Math.max(0, 10 - deducted);
  let tier = 'Small Core / Favorable';
  let tierClass = 'ok';
  if (mode === 'pc-aspects') {
    if (score >= 8) {
      tier = 'Favorable Posterior Core (pc-ASPECTS >= 8)';
      tierClass = 'ok';
    } else if (score >= 6) {
      tier = 'Intermediate Brainstem/PCA Core (pc-ASPECTS 6-7)';
      tierClass = 'warn';
    } else {
      tier = 'Extensive Posterior / Brainstem Infarct (pc-ASPECTS < 6)';
      tierClass = 'danger';
    }
  } else if (score >= 6) {
    tier = 'Standard Favorable Core (ASPECTS 6-10)';
    tierClass = 'ok';
  } else if (score >= 3) {
    tier = 'SELECT2 Large-Core Zone (ASPECTS 3-5)';
    tierClass = 'warn';
  } else {
    tier = 'Very Extensive Core (ASPECTS 0-2 — Outside SELECT2 Core)';
    tierClass = 'danger';
  }

  return {
    mode,
    score,
    deducted,
    involvedLabels,
    tier,
    tierClass
  };
}

export function computeNetWaterUptake(huIschemic, huContralateral) {
  const isch = Math.max(10, Math.min(60, Number(huIschemic) || 34.5));
  const contra = Math.max(15, Math.min(65, Number(huContralateral) || 36.0));
  const deltaHu = Number((contra - isch).toFixed(2));
  const rawNwu = (1 - isch / contra) * 100;
  const nwuPct = Number(Math.max(0, rawNwu).toFixed(1));

  let riskTier = 'LOW EDEMA / EARLY TISSUE';
  let riskClass = 'ok';
  let clinicalNote =
    'Minimal ionic water uptake (< 8.0%). Low baseline vasogenic edema and favorable tissue salvageability profile.';

  if (nwuPct >= 15.0) {
    riskTier = 'HIGH MALIGNANT EDEMA & sICH RISK';
    riskClass = 'danger';
    clinicalNote =
      'NWU >= 15.0% indicates advanced blood-brain barrier breakdown and high risk of malignant MCA edema / hemorrhagic transformation. Prepare neurocritical care & tight post-EVT BP control.';
  } else if (nwuPct >= 11.5) {
    riskTier = 'ELEVATED HT / EDEMA WATCH';
    riskClass = 'warn';
    clinicalNote =
      'NWU 11.5-14.9% exceeds Broocks ischemic edema threshold (~11.5-12.7%). Elevated symptomatic ICH / edema risk after reperfusion; maintain strict normoglycemia & post-EVT SBP guard.';
  } else if (nwuPct >= 8.0) {
    riskTier = 'MODERATE WATER UPTAKE';
    riskClass = 'cyan';
    clinicalNote =
      'NWU 8.0-11.4% reflects evolving cytotoxic/early ionic edema. Standard EVT urgency with baseline post-reperfusion BP target.';
  }

  return {
    huIschemic: Number(isch.toFixed(1)),
    huContralateral: Number(contra.toFixed(1)),
    deltaHu,
    nwuPct,
    riskTier,
    riskClass,
    clinicalNote
  };
}

export function evaluateEvtTriage({
  mode = 'aspects',
  score = 9,
  lkwHours = 4.0,
  age = 68,
  nihss = 16,
  mrs = 0,
  occlusion = 'M1',
  perfusionMode = 'ctp',
  coreMl = 18,
  collateralScore = 2,
  nwuPct = 4.2
}) {
  const isBasilar = occlusion === 'Basilar' || mode === 'pc-aspects';
  const flags = [];

  if (mrs > 2) {
    flags.push(`Pre-stroke mRS ${mrs} exceeds standard Level-1 trial inclusion (mRS 0-1; individualized compassionate/pragmatic review).`);
  } else if (mrs === 2) {
    flags.push('Pre-stroke mRS 2 (mild baseline disability): outside strict Level-1 RCT inclusion (mRS 0-1), though AHA/ESO pragmatic guidelines permit individualized EVT review when salvageable penumbra is substantial.');
  }
  if (nihss < 6) {
    flags.push(`NIHSS ${nihss} < 6: evaluate disabling deficit (aphasia, hemianopia, dominant hand weakness) vs mild non-disabling deficit.`);
  }
  if (nwuPct >= 15.0) {
    flags.push(`High NWU (${nwuPct}%): elevated malignant edema and post-reperfusion hemorrhage vigilance.`);
  }

  if (isBasilar) {
    if (score >= 8 && nihss >= 10 && lkwHours <= 24) {
      return {
        status: 'ELIGIBLE — BASILAR / POSTERIOR CIRCULATION EVT',
        statusClass: 'ok',
        pathway: 'ATTENTION / BAOCHE pc-ASPECTS Framework',
        summary: `Basilar occlusion with pc-ASPECTS ${score}/10, NIHSS ${nihss}, and LKW ${lkwHours} h supports urgent mechanical thrombectomy (plus IVT if < 4.5 h).`,
        actions: [
          'Verify midbrain/pons integrity (pc-ASPECTS >= 8 optimal; 6-7 intermediate).',
          'Prepare 0.068"-0.072" direct aspiration or 4x20-30 mm stent-retriever rescue.',
          'Prevent hypotension prior to basilar recanalization (SBP >= 140 mmHg pre-recan).'
        ],
        flags
      };
    }
    if (score >= 6 && nihss >= 6 && lkwHours <= 24) {
      return {
        status: 'INDIVIDUALIZED — INTERMEDIATE pc-ASPECTS BASILAR EVT',
        statusClass: 'warn',
        pathway: 'Selective Posterior Circulation EVT',
        summary: `pc-ASPECTS ${score}/10 shows moderate posterior burden. Assess pons/midbrain sparing on CTA-SI or DWI before proceeding.`,
        actions: [
          'Confirm absence of bilateral diffuse pontine infarction.',
          'Rapid ADAPT first pass to minimize pontine perforator shear.'
        ],
        flags
      };
    }
    return {
      status: 'DEFER / NON-STANDARD — EXTENSIVE BRAINSTEM CORE',
      statusClass: 'danger',
      pathway: 'Medical Management / Goals Review',
      summary: `pc-ASPECTS ${score}/10 (< 6) or NIHSS ${nihss} outside standard posterior EVT benefit; confirm MRI DWI brainstem status.`,
      actions: ['Review DWI brainstem extent and multidisciplinary neurocritical care goals.'],
      flags
    };
  }

  // Anterior Circulation (ICA-T, M1, M2)
  const isProxLvo = occlusion === 'ICA-T' || occlusion === 'M1';

  // Early window (< 6h)
  if (lkwHours <= 6.0 && score >= 6 && nihss >= 6 && mrs <= 1) {
    return {
      status: 'ELIGIBLE — EARLY-WINDOW STANDARD EVT (< 6 h)',
      statusClass: 'ok',
      pathway: 'AHA/ASA Class I / HERMES Standard LVO',
      summary: `ASPECTS ${score}/10, ${occlusion} occlusion, NIHSS ${nihss}, and LKW ${lkwHours} h meet standard early-window EVT criteria without delaying for CTP.`,
      actions: [
        'Administer IV Tenecteplase (0.25 mg/kg, max 25 mg) or Alteplase if <= 4.5 h and no contraindications.',
        'Proceed directly to angio suite; target Door-to-Puncture <= 60 min.',
        occlusion === 'M2-MeVO' ? 'Use low-profile M2 aspiration (0.035"-0.055") or baby stent-retriever.' : 'Target First-Pass Effect eTICI 2c/3.'
      ],
      flags
    };
  }

  // SELECT2 Large-Core (ASPECTS 3-5 or Core >= 50 mL within 24h)
  const select2ByAspects = score >= 3 && score <= 5;
  const select2ByCore = perfusionMode === 'ctp' && coreMl >= 50 && score >= 3;
  if ((select2ByAspects || select2ByCore) && isProxLvo && lkwHours <= 24.0 && age >= 18 && age <= 85 && mrs <= 1) {
    return {
      status: nwuPct >= 15 ? 'ELIGIBLE (HIGH-EDEMA WATCH) — SELECT2 LARGE-CORE EVT' : 'ELIGIBLE — SELECT2 LARGE-CORE EVT (PMID 36762865)',
      statusClass: nwuPct >= 15 ? 'warn' : 'ok',
      pathway: 'SELECT2 Large Ischemic Core (0-24 h, ASPECTS 3-5 / Core >= 50 mL)',
      summary: `${occlusion} LVO with ASPECTS ${score}/10${perfusionMode === 'ctp' ? ` (Core ${coreMl} mL)` : ''} within 24 h qualifies under SELECT2 (NNT ~7 for mRS 0-2 shift, OR 1.51).`,
      actions: [
        'Counsel family regarding realistic functional recovery shift vs risk of malignant edema.',
        'Limit passes (<= 3) to minimize vessel perforation & hemorrhagic transformation.',
        'Post-EVT strict SBP control (< 140-160 mmHg) and 24h NCCT / ICU neuro-checks.'
      ],
      flags
    };
  }

  // Late window (6 - 24h): DAWN & CTP-Free CLEAR
  if (lkwHours > 6.0 && lkwHours <= 24.0 && isProxLvo && mrs <= 1) {
    if (perfusionMode === 'ctp') {
      const dawnA = age >= 80 && nihss >= 10 && coreMl < 21;
      const dawnB = age < 80 && nihss >= 10 && coreMl < 31;
      const dawnC = age < 80 && nihss >= 20 && coreMl >= 31 && coreMl <= 50;
      if (dawnA || dawnB || dawnC) {
        const groupLabel = dawnA ? 'Group A (Age >= 80, Core < 21 mL)' : dawnB ? 'Group B (Age < 80, Core < 31 mL)' : 'Group C (Age < 80, NIHSS >= 20, Core 31-50 mL)';
        return {
          status: 'ELIGIBLE — DAWN LATE-WINDOW MISMATCH EVT (PMID 29129157)',
          statusClass: 'ok',
          pathway: `DAWN 6-24 h Clinical-Core Mismatch · ${groupLabel}`,
          summary: `${occlusion} occlusion at ${lkwHours} h with NIHSS ${nihss} and Core ${coreMl} mL satisfies DAWN mismatch criteria.`,
          actions: [
            'Proceed urgently to thrombectomy; avoid systemic hypotension during induction.',
            'Evaluate collateral score (Tab 2) to select catheter strategy.'
          ],
          flags
        };
      }
      if (score >= 6 && nihss >= 6 && coreMl < 70) {
        return {
          status: 'ELIGIBLE — DEFUSE-3 / EXTENDED MISMATCH RANGE',
          statusClass: 'ok',
          pathway: 'Extended Window (6-16/24 h) Salvageable Penumbra',
          summary: `Core ${coreMl} mL (< 70 mL) and ASPECTS ${score}/10 support extended-window EVT provided mismatch ratio >= 1.8.`,
          actions: ['Verify penumbral mismatch volume >= 15 mL and proceed to angiography.'],
          flags
        };
      }
    } else {
      // CTP-Free LMIC / CLEAR pathway (Nguyen 2022 PMID 34747975)
      if (score >= 6 && nihss >= 6 && collateralScore >= 1) {
        return {
          status: 'ELIGIBLE — CTP-FREE CLEAR LATE-WINDOW PATHWAY (PMID 34747975)',
          statusClass: 'ok',
          pathway: 'CLEAR NCCT + CTA Collateral-Driven LMIC EVT (6-24 h)',
          summary: `Without CTP/MRI, NCCT ASPECTS ${score}/10 (>= 6) plus CTA Collateral Grade ${collateralScore}/3 and NIHSS ${nihss} qualify for 6-24 h EVT with comparable outcomes to CTP selection.`,
          actions: [
            'Confirm single-phase or multiphase CTA collateral filling and absence of hemorrhage.',
            'Bypass perfusion bottleneck and transfer directly to angiosuite.'
          ],
          flags
        };
      }
      if (score === 5 && collateralScore >= 2 && nihss >= 8) {
        return {
          status: 'BORDERLINE ELIGIBLE — COLLATERAL-SUPPORTED / SELECT2 CTP-FREE',
          statusClass: 'warn',
          pathway: 'CLEAR / SELECT2 Overlap (ASPECTS 5 + Good Collaterals)',
          summary: `ASPECTS 5 with robust CTA Collaterals (${collateralScore}/3) supports EVT under SELECT2 large-core + collateral preservation.`,
          actions: ['Proceed with expedited thrombectomy; monitor NWU % closely.'],
          flags
        };
      }
    }
  }

  // M2 MeVO late window or very low ASPECTS
  if (occlusion === 'M2-MeVO' && score >= 6 && nihss >= 6) {
    return {
      status: lkwHours <= 6 ? 'ELIGIBLE — M2-MeVO DOMINANT/PROXIMAL EVT' : 'SELECTIVE — LATE M2-MeVO EVT (COLLATERAL DEPENDENT)',
      statusClass: lkwHours <= 6 ? 'ok' : 'warn',
      pathway: 'Distal / Medium Vessel Occlusion (MeVO) Triage',
      summary: `M2 occlusion with ASPECTS ${score}/10 and NIHSS ${nihss}. Verify dominant/proximal M2 branch caliber (>= 1.5 mm) and disabling deficit.`,
      actions: ['Use gentle 0.035"-0.055" distal aspiration or low-profile 3 mm stent-retriever to minimize vessel avulsion.'],
      flags
    };
  }

  return {
    status: 'OUTSIDE STANDARD EVT CRITERIA — INDIVIDUALIZED MULTIDISCIPLINARY REVIEW',
    statusClass: 'danger',
    pathway: 'Non-Qualifying Core / Time / Deficit Combination',
    summary: `Current parameters (ASPECTS ${score}/10, LKW ${lkwHours} h, NIHSS ${nihss}, mRS ${mrs}, ${occlusion}) fall outside standard randomized trial inclusion boundaries.`,
    actions: [
      'Re-verify baseline NCCT ASPECTS, true LKW timestamp, and disabling clinical signs.',
      'Initiate secondary prevention, neuroprotective physiology (normothermia, normoglycemia, euvolemia), and stroke unit care.'
    ],
    flags
  };
}

export function renderAspectsSvg(mode = 'aspects', laterality = 'left', involvedIds = []) {
  const active = new Set(involvedIds);
  const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  const fillFor = (id, defaultFill) => (active.has(id) ? 'var(--accent-rose-soft)' : defaultFill);
  const strokeFor = (id) => (active.has(id) ? 'var(--accent-rose)' : 'var(--accent-cyan)');
  const swFor = (id) => (active.has(id) ? '2.6' : '1.4');

  if (mode === 'pc-aspects') {
    const regionBtn = (id, label, pts, d, lx, ly) => `
      <g class="svg-interactive-region" data-aspects-region="${esc(id)}" role="button" tabindex="0" aria-pressed="${String(active.has(id))}" aria-label="${esc(label)} (-${pts} pt)">
        <path d="${d}" fill="${fillFor(id, 'var(--bg-secondary)')}" stroke="${strokeFor(id)}" stroke-width="${swFor(id)}" />
        <text x="${lx}" y="${ly}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${active.has(id) ? 'var(--accent-rose)' : 'var(--text-primary)'}">${esc(id)}</text>
      </g>
    `;

    return `
      <svg viewBox="0 0 640 295" role="img" aria-label="Interactive Posterior Circulation pc-ASPECTS Axial Slices">
        <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Caudal Pons &amp; Cerebellum (4 pts)</text>
        <text x="480" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Rostral Midbrain, Thalami &amp; Occipital (6 pts)</text>
        <text x="26" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">R</text>
        <text x="284" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">L</text>
        <text x="346" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">R</text>
        <text x="604" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">L</text>

        <!-- Slice 1: Pons + Cerebellum -->
        <ellipse cx="160" cy="155" rx="120" ry="118" fill="var(--bg-elevated)" stroke="var(--border-subtle)" stroke-width="2" />
        <path d="M100,62 C135,52 185,52 220,62 C230,90 215,120 160,122 C105,120 90,90 100,62 Z" fill="var(--bg-primary)" stroke="var(--border-subtle)" stroke-width="1.2" opacity="0.6" />
        ${regionBtn('PONS', 'Pons', 2, 'M130,115 C148,108 172,108 190,115 L194,158 C176,168 144,168 126,158 Z', 160, 144)}
        ${regionBtn('CB-R', 'Right Cerebellum', 1, 'M62,158 C78,138 112,135 124,158 C126,205 108,242 78,225 C56,210 50,178 62,158 Z', 92, 190)}
        ${regionBtn('CB-L', 'Left Cerebellum', 1, 'M258,158 C242,138 208,135 196,158 C194,205 212,242 242,225 C264,210 270,178 258,158 Z', 228, 190)}

        <!-- Slice 2: Midbrain + Thalami + Occipital -->
        <ellipse cx="480" cy="155" rx="120" ry="118" fill="var(--bg-elevated)" stroke="var(--border-subtle)" stroke-width="2" />
        <line x1="480" y1="38" x2="480" y2="272" stroke="var(--border-subtle)" stroke-dasharray="3 3" />
        ${regionBtn('MB', 'Midbrain', 2, 'M454,132 C470,124 490,124 506,132 L500,166 C488,174 472,174 460,166 Z', 480, 152)}
        ${regionBtn('TH-R', 'Right Thalamus', 1, 'M430,96 C448,88 468,96 474,120 L452,132 C432,126 424,110 430,96 Z', 450, 114)}
        ${regionBtn('TH-L', 'Left Thalamus', 1, 'M530,96 C512,88 492,96 486,120 L508,132 C528,126 536,110 530,96 Z', 510, 114)}
        ${regionBtn('OCC-R', 'Right Occipital Lobe', 1, 'M388,176 C418,172 452,188 476,218 L476,262 C432,262 394,234 384,192 Z', 432, 224)}
        ${regionBtn('OCC-L', 'Left Occipital Lobe', 1, 'M572,176 C542,172 508,188 484,218 L484,262 C528,262 566,234 576,192 Z', 528, 224)}
      </svg>
    `;
  }

  // Anterior Circulation NCCT ASPECTS (Radiological orientation: R on left, L on right)
  const isLeft = laterality !== 'right';
  const mirrorX = (cx, x) => (isLeft ? x : 2 * cx - x);
  const mapPolygon = (cx, pts) =>
    pts
      .map(([x, y]) => `${mirrorX(cx, x)},${y}`)
      .join(' ');

  const polyBtn = (cx, id, label, pts, lx, ly) => {
    const mx = mirrorX(cx, lx);
    return `
      <g class="svg-interactive-region" data-aspects-region="${esc(id)}" role="button" tabindex="0" aria-pressed="${String(active.has(id))}" aria-label="${esc(label)} (-1 pt)">
        <polygon points="${mapPolygon(cx, pts)}" fill="${fillFor(id, 'var(--bg-secondary)')}" stroke="${strokeFor(id)}" stroke-width="${swFor(id)}" stroke-linejoin="round" />
        <text x="${mx}" y="${ly}" text-anchor="middle" font-size="11" font-weight="800" fill="${active.has(id) ? 'var(--accent-rose)' : 'var(--text-primary)'}">${esc(id)}</text>
      </g>
    `;
  };

  return `
    <svg viewBox="0 0 640 295" role="img" aria-label="Interactive Anterior Circulation NCCT ASPECTS Axial Slices">
      <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Ganglionic Level (C, L, IC, I, M1–M3)</text>
      <text x="480" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Supraganglionic Level (M4–M6)</text>
      <text x="26" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">R</text>
      <text x="284" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">L</text>
      <text x="346" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">R</text>
      <text x="604" y="42" font-size="11" font-weight="800" fill="var(--accent-amber)">L</text>

      <!-- Slice 1: Ganglionic -->
      <ellipse cx="160" cy="158" rx="112" ry="122" fill="var(--bg-elevated)" stroke="var(--border-subtle)" stroke-width="2.2" />
      <line x1="160" y1="36" x2="160" y2="280" stroke="var(--border-subtle)" stroke-dasharray="3 3" />
      <!-- Ventricles reference -->
      <path d="M158,108 C148,106 144,126 156,142 L160,142 L164,142 C176,126 172,106 162,108 Z" fill="var(--bg-code)" stroke="var(--border-subtle)" />
      <!-- Interactive MCA regions on affected hemisphere -->
      ${polyBtn(160, 'M1', 'M1 Anterior MCA Cortex', [[182, 56], [238, 74], [254, 114], [218, 124], [186, 102]], 218, 94)}
      ${polyBtn(160, 'M2', 'M2 Lateral MCA Cortex', [[226, 126], [262, 122], [268, 182], [228, 182]], 247, 156)}
      ${polyBtn(160, 'M3', 'M3 Posterior MCA Cortex', [[222, 186], [264, 188], [244, 240], [194, 248], [190, 212]], 225, 218)}
      ${polyBtn(160, 'I', 'Insular Ribbon', [[210, 118], [223, 124], [223, 184], [210, 186], [204, 152]], 214, 155)}
      ${polyBtn(160, 'C', 'Caudate Head', [[166, 106], [183, 108], [182, 134], [166, 136]], 174, 125)}
      ${polyBtn(160, 'L', 'Lentiform Nucleus', [[184, 126], [204, 132], [204, 174], [184, 168]], 194, 154)}
      ${polyBtn(160, 'IC', 'Internal Capsule', [[166, 140], [182, 136], [186, 176], [168, 182]], 176, 164)}

      <!-- Slice 2: Supraganglionic -->
      <ellipse cx="480" cy="158" rx="108" ry="120" fill="var(--bg-elevated)" stroke="var(--border-subtle)" stroke-width="2.2" />
      <line x1="480" y1="38" x2="480" y2="278" stroke="var(--border-subtle)" stroke-dasharray="3 3" />
      <rect x="468" y="114" width="24" height="68" rx="9" fill="var(--bg-code)" stroke="var(--border-subtle)" />
      ${polyBtn(480, 'M4', 'M4 Ant Supraganglionic Cortex', [[502, 56], [556, 76], [574, 122], [512, 126], [498, 96]], 532, 98)}
      ${polyBtn(480, 'M5', 'M5 Lat Supraganglionic Cortex', [[512, 130], [578, 128], [580, 188], [514, 188]], 546, 162)}
      ${polyBtn(480, 'M6', 'M6 Post Supraganglionic Cortex', [[510, 192], [574, 194], [552, 246], [500, 254], [496, 214]], 532, 224)}
    </svg>
  `;
}

export function sampleNcctPhantomAt(phantom, normX, normY) {
  const isLeft = phantom.laterality !== 'right';
  const onLeftBrainSide = normX >= 0.5;
  const inIschemicHemi = (isLeft && onLeftBrainSide) || (!isLeft && !onLeftBrainSide);
  const dx = normX - 0.5;
  const dy = normY - 0.5;
  const dist = Math.hypot(dx, dy);

  if (dist > 0.42) {
    return { region: 'Calvarium / Air', hu: dist > 0.45 ? -990 : 780, isIschemicSide: inIschemicHemi };
  }
  if (Math.abs(dx) < 0.06 && dy > -0.14 && dy < 0.1) {
    return { region: 'Lateral Ventricle CSF', hu: 7.5, isIschemicSide: inIschemicHemi };
  }
  if (inIschemicHemi && dist > 0.14 && dist < 0.37 && dy > -0.25 && dy < 0.25) {
    return { region: 'Ischemic Parenchyma ROI', hu: phantom.huIschemic, isIschemicSide: true };
  }
  return { region: 'Contralateral Normal Parenchyma', hu: phantom.huContralateral, isIschemicSide: false };
}

export function renderNcctPhantomCanvas(canvas, phantom, roiProbe = null, windowPreset = 'stroke-w40') {
  if (!canvas || !phantom) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#020409';
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const rx = w * 0.37;
  const ry = h * 0.42;

  // Outer skull bone table
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 12, ry + 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#e2e8f0';
  ctx.fill();

  // Inner brain parenchyma baseline (adjusted by window preset)
  const narrow = windowPreset === 'stroke-w40';
  const contraGray = narrow ? 158 : 124;
  const dropRatio = Math.max(0.45, Math.min(1.0, phantom.huIschemic / phantom.huContralateral));
  const edemaDrop = (1 - dropRatio) * (narrow ? 340 : 190);
  const ischGray = Math.max(48, Math.round(contraGray - edemaDrop));

  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgb(${contraGray}, ${contraGray}, ${contraGray})`;
  ctx.fill();

  // Ischemic hypodensity overlay on affected hemisphere
  const isLeft = phantom.laterality !== 'right';
  const sideSign = isLeft ? 1 : -1;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx - 3, ry - 3, 0, 0, Math.PI * 2);
  ctx.clip();

  const grad = ctx.createRadialGradient(
    cx + sideSign * rx * 0.48,
    cy - 6,
    12,
    cx + sideSign * rx * 0.45,
    cy,
    rx * (phantom.involvedRegions.length >= 4 ? 0.82 : 0.46)
  );
  grad.addColorStop(0, `rgba(${ischGray}, ${ischGray}, ${ischGray}, 0.96)`);
  grad.addColorStop(0.72, `rgba(${ischGray + 10}, ${ischGray + 10}, ${ischGray + 10}, 0.68)`);
  grad.addColorStop(1, `rgba(${contraGray}, ${contraGray}, ${contraGray}, 0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(isLeft ? cx : cx - rx, cy - ry, rx, ry * 2);
  ctx.restore();

  // Falx cerebri midline
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy - ry + 6);
  ctx.lineTo(cx, cy + ry - 6);
  ctx.stroke();

  // Lateral ventricles (CSF dark)
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(cx - 2, cy - 34);
  ctx.quadraticCurveTo(cx - 20, cy - 30, cx - 12, cy + 8);
  ctx.lineTo(cx - 2, cy + 2);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + 2, cy - 34);
  ctx.quadraticCurveTo(cx + 20, cy - 30, cx + 12, cy + 8);
  ctx.lineTo(cx + 2, cy + 2);
  ctx.closePath();
  ctx.fill();

  // Hyperdense MCA vessel sign if present
  if (phantom.hyperdenseM1) {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + sideSign * 22, cy + 16);
    ctx.lineTo(cx + sideSign * 64, cy + 8);
    ctx.stroke();
  }

  // Paired ROI Measurement Rings (Ischemic vs Contralateral Mirror)
  const ischX = roiProbe?.xPx ?? cx + sideSign * rx * 0.52;
  const ischY = roiProbe?.yPx ?? cy - 4;
  const contraX = cx - (ischX - cx);
  const contraY = ischY;

  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#fb7185';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(ischX, ischY, 18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(contraX, contraY, 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Labels & Orientation
  ctx.font = 'bold 12px ui-monospace, monospace';
  ctx.fillStyle = '#f59e0b';
  ctx.fillText('R', 16, 24);
  ctx.fillText('L', w - 26, 24);

  ctx.fillStyle = '#fb7185';
  ctx.fillText(`Isch ROI: ${phantom.huIschemic.toFixed(1)} HU`, 14, h - 14);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`Mirror ROI: ${phantom.huContralateral.toFixed(1)} HU`, w - 180, h - 14);
}

export function renderUploadedNcctCanvas(canvas, img) {
  if (!canvas || !img) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#020409';
  ctx.fillRect(0, 0, w, h);

  const scale = Math.min(w / img.width, h / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  const ox = (w - drawW) / 2;
  const oy = (h - drawH) / 2;
  ctx.drawImage(img, ox, oy, drawW, drawH);

  ctx.font = 'bold 11px ui-monospace, monospace';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('LOCAL BROWSER MEMORY ONLY · ZERO UPLOAD', 12, 20);
}
