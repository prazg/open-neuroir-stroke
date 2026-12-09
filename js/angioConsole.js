/**
 * Tab 3 Domain Engine: Live Biphasic Angio-Suite Timer, Territory-Weighted eTICI Graphical Grader,
 * Weight-Dosed Bridging Thrombolysis (Tenecteplase 0.25 mg/kg vs Alteplase 0.9 mg/kg),
 * eTICI-Stratified Post-EVT SBP Protocol, DAVF/SDH/MMA Rescue Context (Davies 2024 EMBOLISE),
 * and B&W Printable Angio/EVT Sign-Out Report (#printable-report).
 */

export const ANGIO_MILESTONES = Object.freeze([
  { id: 'door', label: 'Door Arrival', targetMaxMin: 0, warnMaxMin: 0, metric: 'T0 Anchor' },
  { id: 'ct', label: 'NCCT / CTA Read', targetMaxMin: 15, warnMaxMin: 25, metric: 'Door-to-CT' },
  { id: 'needle', label: 'IVT Needle (TNK / tPA)', targetMaxMin: 30, warnMaxMin: 45, metric: 'Door-to-Needle' },
  { id: 'puncture', label: 'Groin / Radial Puncture', targetMaxMin: 60, warnMaxMin: 90, metric: 'Door-to-Puncture' },
  { id: 'clot', label: 'First Clot Contact', targetMaxMin: 75, warnMaxMin: 105, metric: 'Puncture-to-Clot <= 15m' },
  { id: 'recan', label: 'First-Pass Recanalization', targetMaxMin: 90, warnMaxMin: 120, metric: 'Puncture-to-Recan <= 30m' }
]);

export const ETICI_TERRITORIES = Object.freeze([
  { id: 'lsa', label: 'Lenticulostriate / Deep', weight: 15, cx: 145, cy: 168 },
  { id: 'm1-ant', label: 'Ant Frontal MCA (M1/M4)', weight: 18, cx: 140, cy: 84 },
  { id: 'm2-rol', label: 'Rolandic / Opercular (M2/M5)', weight: 22, cx: 235, cy: 96 },
  { id: 'm3-par', label: 'Sup Parietal / Angular', weight: 17, cx: 312, cy: 132 },
  { id: 'm4-temp', label: 'Post Temporal / Occipital (M3/M6)', weight: 18, cx: 258, cy: 204 },
  { id: 'distal', label: 'Distal Cortical Blush / Watershed', weight: 10, cx: 344, cy: 192 }
]);

export const ETICI_GRADES = Object.freeze([
  { grade: '0', range: '0% (No Penetration)', summary: 'No antegrade flow beyond occlusion; failed recanalization.', badge: 'danger' },
  { grade: '1', range: '0% Territory (Trickle)', summary: 'Contrast penetrates past clot without distal cortical capillary filling.', badge: 'danger' },
  { grade: '2a', range: '1% - 49% Territory', summary: 'Partial reperfusion (< 50% of downstream territory). Attempt rescue pass if safe.', badge: 'warn' },
  { grade: '2b50', range: '50% - 66% Territory', summary: 'Substantial reperfusion (50-66%); traditional minimum benchmark, consider distal rescue if M2 accessible.', badge: 'cyan' },
  { grade: '2b67', range: '67% - 89% Territory', summary: 'Expanded TICI successful reperfusion (67-89%) associated with strong mRS 0-2 outcomes.', badge: 'ok' },
  { grade: '2c', range: '90% - 99% Territory', summary: 'Near-complete reperfusion with minimal slow distal cortical branch blush.', badge: 'ok' },
  { grade: '3', range: '100% Complete', summary: 'Complete anterograde reperfusion of entire occluded vascular territory without residual branch cutoff.', badge: 'ok' }
]);

export function formatMmSs(totalSeconds) {
  const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function evaluateAngioTimings(milestonesSec = {}, passes = 1, eticiGrade = '2c') {
  const door = Number(milestonesSec.door ?? 0);
  const ct = milestonesSec.ct ?? null;
  const needle = milestonesSec.needle ?? null;
  const puncture = milestonesSec.puncture ?? null;
  const clot = milestonesSec.clot ?? null;
  const recan = milestonesSec.recan ?? null;

  const minDiff = (later, earlier) =>
    later !== null && earlier !== null ? Number(((later - earlier) / 60).toFixed(1)) : null;

  const doorToCt = minDiff(ct, door);
  const doorToNeedle = minDiff(needle, door);
  const doorToPuncture = minDiff(puncture, door);
  const punctureToClot = minDiff(clot, puncture);
  const punctureToRecan = minDiff(recan, puncture);
  const doorToRecan = minDiff(recan, door);

  const gradeMetric = (val, target, warn) => {
    if (val === null) return { text: 'Pending', status: 'cyan' };
    if (val <= target) return { text: `${val} min (On Target)`, status: 'ok' };
    if (val <= warn) return { text: `${val} min (Borderline)`, status: 'warn' };
    return { text: `${val} min (Delayed > ${warn}m)`, status: 'danger' };
  };

  const isSuccess = ['2b67', '2c', '3', '2b50'].includes(eticiGrade);
  const firstPassEffect = passes === 1 && ['2c', '3'].includes(eticiGrade);

  return {
    doorToCt: gradeMetric(doorToCt, 15, 25),
    doorToNeedle: gradeMetric(doorToNeedle, 30, 45),
    doorToPuncture: gradeMetric(doorToPuncture, 60, 90),
    punctureToClot: gradeMetric(punctureToClot, 15, 25),
    punctureToRecan: gradeMetric(punctureToRecan, 30, 45),
    doorToRecan: gradeMetric(doorToRecan, 90, 120),
    firstPassEffect,
    isSuccess,
    passes
  };
}

export function computeEticiFromSectors(reperfusedIds = [], minimalPenetration = false) {
  const active = new Set(reperfusedIds);
  let pct = 0;
  for (const sec of ETICI_TERRITORIES) {
    if (active.has(sec.id)) pct += sec.weight;
  }
  pct = Math.max(0, Math.min(100, pct));

  let grade = '0';
  if (pct === 100) grade = '3';
  else if (pct >= 90) grade = '2c';
  else if (pct >= 67) grade = '2b67';
  else if (pct >= 50) grade = '2b50';
  else if (pct >= 1) grade = '2a';
  else grade = minimalPenetration ? '1' : '0';

  const meta = ETICI_GRADES.find((g) => g.grade === grade) || ETICI_GRADES[0];
  return {
    reperfusedPct: pct,
    grade,
    summary: meta.summary,
    badge: meta.badge,
    successfulRecan: ['2b50', '2b67', '2c', '3'].includes(grade),
    excellentRecan: ['2b67', '2c', '3'].includes(grade)
  };
}

export function getPresetSectorsForEtici(grade) {
  switch (grade) {
    case '3':
      return { sectors: ETICI_TERRITORIES.map((s) => s.id), minimalPenetration: false };
    case '2c':
      return { sectors: ['lsa', 'm1-ant', 'm2-rol', 'm3-par', 'm4-temp'], minimalPenetration: false }; // 90%
    case '2b67':
      return { sectors: ['lsa', 'm1-ant', 'm2-rol', 'm3-par'], minimalPenetration: false }; // 72%
    case '2b50':
      return { sectors: ['lsa', 'm1-ant', 'm2-rol'], minimalPenetration: false }; // 55%
    case '2a':
      return { sectors: ['lsa', 'm1-ant'], minimalPenetration: false }; // 33%
    case '1':
      return { sectors: [], minimalPenetration: true };
    default:
      return { sectors: [], minimalPenetration: false };
  }
}

export function computeBridgingThrombolysis({ weightKg = 75, agent = 'tenecteplase', eligible = true }) {
  const wt = Math.max(30, Math.min(200, Number(weightKg) || 75));
  if (!eligible) {
    return {
      eligible: false,
      agent,
      weightKg: wt,
      totalMg: 0,
      bolusMg: 0,
      bolusMl: 0,
      infusionMg: 0,
      infusionRateMlHr: 0,
      capped: false,
      regimenLabel: 'Direct EVT Only (IVT Deferred / Contraindicated)',
      dosingSummary: 'Proceed directly to mechanical thrombectomy without bridging IV thrombolysis; verify anticoagulation / trauma / time-window exclusions.'
    };
  }

  if (agent === 'tenecteplase') {
    const rawMg = wt * 0.25;
    const capped = rawMg > 25.0;
    const totalMg = Number(Math.min(25.0, rawMg).toFixed(1));
    const bolusMl = Number((totalMg / 5.0).toFixed(2)); // 5 mg/mL standard reconstitution
    return {
      eligible: true,
      agent: 'tenecteplase',
      weightKg: wt,
      totalMg,
      bolusMg: totalMg,
      bolusMl,
      infusionMg: 0,
      infusionRateMlHr: 0,
      capped,
      regimenLabel: 'Tenecteplase (TNK) 0.25 mg/kg IV Bolus (AcT Trial PMID 35779553)',
      dosingSummary: `Administer ${totalMg} mg (${bolusMl} mL at 5 mg/mL) single IV push over 5 seconds${capped ? ' [CAPPED at 25.0 mg max]' : ''}. No continuous infusion pump required prior to angiosuite transfer.`
    };
  }

  // Alteplase 0.9 mg/kg (max 90 mg): 10% bolus over 1 min, 90% infusion over 60 min (1 mg/mL)
  const rawMg = wt * 0.9;
  const capped = rawMg > 90.0;
  const totalMg = Number(Math.min(90.0, rawMg).toFixed(1));
  const bolusMg = Number((totalMg * 0.1).toFixed(1));
  const infusionMg = Number((totalMg * 0.9).toFixed(1));
  return {
    eligible: true,
    agent: 'alteplase',
    weightKg: wt,
    totalMg,
    bolusMg,
    bolusMl: bolusMg,
    infusionMg,
    infusionRateMlHr: infusionMg,
    capped,
    regimenLabel: 'Alteplase (tPA) 0.9 mg/kg (10% Bolus + 90% 60-min Infusion)',
    dosingSummary: `Total ${totalMg} mg${capped ? ' [CAPPED at 90.0 mg max]' : ''}: give ${bolusMg} mg (${bolusMg} mL at 1 mg/mL) IV bolus over 1 min, followed by ${infusionMg} mg (${infusionMg} mL/hr) over 60 min.`
  };
}

export function evaluatePostEvtProtocol({ eticiGrade = '2c', nwuPct = 4.2, ivtGiven = false }) {
  let sbpTarget = '120 - 140 mmHg';
  let sbpRationale = 'Near-complete/complete recanalization (eTICI 2c/3): prevent reperfusion hyperperfusion injury while avoiding < 110 mmHg watershed drop.';
  let urgencyClass = 'ok';

  if (eticiGrade === '0' || eticiGrade === '1') {
    sbpTarget = ivtGiven ? '140 - 180 mmHg (Strict < 180 IVT Cap)' : '180 - 220 mmHg (Permissive Hypertension)';
    sbpRationale = 'Failed recanalization (eTICI 0/1): tissue remains strictly collateral-dependent. Avoid aggressive BP lowering unless IVT given (< 180/105 mmHg) or malignant HT.';
    urgencyClass = 'danger';
  } else if (eticiGrade === '2a') {
    sbpTarget = ivtGiven ? '140 - 175 mmHg (< 180 IVT Cap)' : '140 - 180 mmHg';
    sbpRationale = 'Partial reperfusion (eTICI 2a): maintain collateral driving pressure to residual occluded branches.';
    urgencyClass = 'warn';
  } else if (eticiGrade === '2b50') {
    sbpTarget = ivtGiven || nwuPct >= 11.5 ? '130 - 150 mmHg' : '130 - 160 mmHg';
    sbpRationale = 'Moderate reperfusion (eTICI 2b50): balance residual territory perfusion against hyperperfusion risk in reperfused bed.';
    urgencyClass = 'cyan';
  } else if (eticiGrade === '2b67') {
    sbpTarget = ivtGiven || nwuPct >= 11.5 ? '120 - 140 mmHg' : '120 - 150 mmHg';
    sbpRationale = 'Successful expanded reperfusion (eTICI 2b67): moderate SBP control protects reperfused core without risking hypoperfusion (avoid < 120 mmHg intensive drops per ENCHANTED2/MT).';
  } else {
    // 2c or 3
    sbpTarget = ivtGiven || nwuPct >= 11.5 ? '120 - 140 mmHg (Strict Reperfusion Guard)' : '120 - 150 mmHg (Avoid < 120 mmHg Drop)';
    if (nwuPct >= 15.0) {
      sbpTarget = '120 - 135 mmHg + Osmotherapy / Edema Watch';
      sbpRationale = `High pre-EVT Net Water Uptake (${nwuPct}%) with eTICI ${eticiGrade} increases hemorrhagic transformation & malignant edema risk; obtain early dual-energy CT and neurosurgical decompression standby.`;
      urgencyClass = 'warn';
    }
  }

  return {
    eticiGrade,
    sbpTarget,
    sbpRationale,
    urgencyClass,
    monitoringItems: [
      'Neuro checks & groin/radial puncture site inspection q15m x 2 h, q30m x 6 h, q1h x 16 h.',
      'Dual-energy CT (or 24 h NCCT) to distinguish iodinated contrast staining from symptomatic ICH.',
      ivtGiven
        ? 'Hold antiplatelets / anticoagulants x 24 h post-IVT until 24 h CT excludes hemorrhage (unless emergent carotid stenting rescue required).'
        : 'Confirm vascular sheath hemostasis (radial TR-band or femoral closure device) and secondary stroke prevention workup.',
      'Davies 2024 EMBOLISE / NeuroIR Rescue Note (PMID 39565988): In anticoagulated / antiplatelet stroke survivors developing subacute/chronic subdural hematoma (cSDH) or post-intervention dural bleeding / MMA pathology, adjunctive MMA embolization reduces 90-day recurrence/reoperation (4.1% vs 11.3%). Always map ophthalmic-MMA recurrent meningeal & petrosal CN VII anastomoses before liquid embolic injection.'
    ]
  };
}

export function renderEticiTerritorySvg(reperfusedIds = [], grade = '2c') {
  const active = new Set(reperfusedIds);
  const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  const wedge = (id, label, wt, d, lx, ly) => {
    const on = active.has(id);
    return `
      <g class="svg-interactive-region" data-etici-sector="${esc(id)}" role="button" tabindex="0" aria-pressed="${String(on)}" aria-label="${esc(label)} (${wt}%)">
        <path d="${d}" fill="${on ? 'var(--accent-emerald-soft)' : 'var(--accent-rose-soft)'}" stroke="${on ? 'var(--accent-emerald)' : 'var(--accent-rose)'}" stroke-width="${on ? '2.4' : '1.8'}" stroke-linejoin="round" />
        <text x="${lx}" y="${ly}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${on ? 'var(--accent-emerald-text)' : 'var(--accent-rose)'}">${esc(id.toUpperCase())}</text>
        <text x="${lx}" y="${ly + 13}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-primary)">${wt}%</text>
      </g>
    `;
  };

  return `
    <svg viewBox="0 0 440 275" role="img" aria-label="Interactive Territory-Weighted eTICI Lateral Cerebral Angiogram Map">
      <text x="220" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Click MCA Vascular Sub-Territories (eTICI ${esc(grade)})</text>
      <!-- Cranial lateral silhouette -->
      <path d="M84,230 C64,170 72,82 145,50 C225,22 332,44 374,116 C398,162 372,226 308,236 L142,236 Z" fill="var(--bg-elevated)" stroke="var(--border-subtle)" stroke-width="2" />

      ${wedge('m1-ant', 'Ant Frontal MCA (M1/M4)', 18, 'M94,132 C98,84 138,56 196,48 L194,126 L124,148 Z', 142, 95)}
      ${wedge('m2-rol', 'Rolandic / Opercular (M2/M5)', 22, 'M198,48 C246,44 282,58 308,82 L268,144 L196,126 Z', 244, 92)}
      ${wedge('m3-par', 'Sup Parietal / Angular', 17, 'M310,84 C344,104 364,132 368,166 L292,168 L270,144 Z', 320, 134)}
      ${wedge('distal', 'Distal Cortical Watershed', 10, 'M368,168 C366,204 340,226 302,232 L292,170 Z', 332, 198)}
      ${wedge('m4-temp', 'Post Temporal / Occipital (M3/M6)', 18, 'M192,152 L290,170 L300,232 L188,230 Z', 242, 198)}
      ${wedge('lsa', 'Lenticulostriate / Deep', 15, 'M122,152 L192,130 L188,214 L126,214 Z', 156, 174)}

      <!-- ICA / M1 Vascular Trunk -->
      <path d="M126,258 L126,188 Q126,158 158,154 L230,148" fill="none" stroke="var(--accent-cyan)" stroke-width="4" stroke-linecap="round" />
      <circle cx="158" cy="154" r="4.5" fill="var(--accent-amber)" />
    </svg>
  `;
}

export function formatPrintableEvtReportHtml({
  caseId,
  aspectsResult,
  nwuResult,
  evtTriage,
  collateralGrade,
  cbsResult,
  archResult,
  catheterResult,
  timingsResult,
  eticiResult,
  bridgingResult,
  postEvtResult
}) {
  const esc = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');

  return `
    <div style="font-family: Georgia, serif; color: #000000;">
      <h1 style="margin:0 0 4pt;">OpenNeuroIR-Stroke — Acute Stroke EVT &amp; Angio Sign-Out Report</h1>
      <p style="margin:0 0 8pt; font-size:9.5pt;"><strong>Non-SaMD Educational / Research Record · Zero-PHI (No Patient Identity Stored)</strong></p>
      <p style="margin:0 0 8pt;"><strong>De-Identified Case ID:</strong> ${esc(caseId)} &nbsp;|&nbsp; <strong>Generated (UTC):</strong> ${esc(new Date().toISOString())}</p>

      <h2 style="margin:8pt 0 4pt; font-size:11.5pt;">1. NCCT ASPECTS / NWU &amp; EVT Triage</h2>
      <table>
        <tbody>
          <tr><th>Score Mode</th><td>${esc(aspectsResult.mode.toUpperCase())} (${esc(aspectsResult.score)}/10 — ${esc(aspectsResult.tier)})</td><th>Involved Regions</th><td>${esc(aspectsResult.involvedLabels.join(', ') || 'None')}</td></tr>
          <tr><th>Net Water Uptake</th><td>${esc(nwuResult.nwuPct)}% (Delta ${esc(nwuResult.deltaHu)} HU; ${esc(nwuResult.huIschemic)} vs ${esc(nwuResult.huContralateral)} HU)</td><th>Edema Risk</th><td>${esc(nwuResult.riskTier)}</td></tr>
          <tr><th>EVT Triage Decision</th><td colspan="3"><strong>${esc(evtTriage.status)}</strong> — ${esc(evtTriage.summary)}</td></tr>
        </tbody>
      </table>

      <h2 style="margin:8pt 0 4pt; font-size:11.5pt;">2. CTA Collaterals, Clot Burden &amp; Catheter Sizing</h2>
      <table>
        <tbody>
          <tr><th>CTA Collateral Score</th><td>Tan Grade ${esc(collateralGrade)}/3</td><th>Clot Burden Score</th><td>CBS ${esc(cbsResult.cbs)}/10 (${esc(cbsResult.burdenTier)})</td></tr>
          <tr><th>Arch &amp; Access</th><td>${esc(archResult.archLabel)}${archResult.isBovine ? ' + Bovine' : ''} via ${esc(archResult.accessRoute.toUpperCase())}</td><th>Guide Plan</th><td>${esc(archResult.recommendation)}</td></tr>
          <tr><th>Target Vessel &amp; Catheter</th><td>${esc(catheterResult.vesselName)} (${esc(catheterResult.vesselDiameterMm)} mm) / ${esc(catheterResult.catheterId)}" ID (${esc(catheterResult.catheterIdMm)} mm)</td><th>CVR &amp; Flow</th><td>ID/Vessel = ${esc(catheterResult.cvrId)}, Flow = ${esc(catheterResult.relativeFlowVs055)}x vs 0.055"</td></tr>
          <tr><th>Stent-Retriever &amp; Technique</th><td colspan="3">${esc(catheterResult.srSize)} via ${esc(catheterResult.microcatheter)} · ${esc(catheterResult.technique)}</td></tr>
        </tbody>
      </table>

      <h2 style="margin:8pt 0 4pt; font-size:11.5pt;">3. Angio-Suite Timings, eTICI Reperfusion &amp; Post-EVT Orders</h2>
      <table>
        <tbody>
          <tr><th>Door-to-CT</th><td>${esc(timingsResult.doorToCt.text)}</td><th>Door-to-Needle</th><td>${esc(timingsResult.doorToNeedle.text)}</td></tr>
          <tr><th>Door-to-Puncture</th><td>${esc(timingsResult.doorToPuncture.text)}</td><th>Puncture-to-Recan</th><td>${esc(timingsResult.punctureToRecan.text)} (${esc(timingsResult.passes)} pass)</td></tr>
          <tr><th>Final Reperfusion</th><td><strong>eTICI ${esc(eticiResult.grade)}</strong> (${esc(eticiResult.reperfusedPct)}% territory)</td><th>Bridging IVT</th><td>${esc(bridgingResult.regimenLabel)} (${esc(bridgingResult.totalMg)} mg)</td></tr>
          <tr><th>Post-EVT SBP Target</th><td colspan="3"><strong>${esc(postEvtResult.sbpTarget)}</strong> — ${esc(postEvtResult.sbpRationale)}</td></tr>
        </tbody>
      </table>
    </div>
  `;
}
