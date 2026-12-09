/**
 * Tab 2 Domain Engine: CTA Collateral Score (Tan/Menon 0-3), Clot Burden Score (CBS 0-10),
 * Aortic Arch Tortuosity (Type I-III) + Bovine / Transradial vs Transfemoral Access,
 * and Target Vessel -> Aspiration Catheter (0.055"-0.074" + MeVO) CVR, Poiseuille Flow & Stent-Retriever Matcher.
 */

export const CTA_COLLATERAL_GRADES = Object.freeze([
  {
    grade: 0,
    label: 'Grade 0 — Absent Collaterals (0% Filling)',
    prognosis: 'Fast Progressor',
    summary: '0% filling of occluded MCA pial territory compared with contralateral hemisphere. Rapid core expansion; minimize puncture time.',
    badgeClass: 'danger'
  },
  {
    grade: 1,
    label: 'Grade 1 — Poor Collaterals (> 0% to <= 50%)',
    prognosis: 'Intermediate-Fast Progressor',
    summary: '<= 50% pial collateral filling on CTA. Narrow salvage window; prioritize immediate first-pass recanalization.',
    badgeClass: 'warn'
  },
  {
    grade: 2,
    label: 'Grade 2 — Good / Moderate Collaterals (> 50% to < 100%)',
    prognosis: 'Slow-Moderate Progressor',
    summary: '> 50% territory filling sustains penumbral viability and supports late-window CLEAR / DAWN triage.',
    badgeClass: 'cyan'
  },
  {
    grade: 3,
    label: 'Grade 3 — Excellent Collaterals (100% Symmetric)',
    prognosis: 'Slow Progressor',
    summary: '100% symmetric collateral filling of occluded territory. Best tissue preservation and favorable mRS 0-2 odds.',
    badgeClass: 'ok'
  }
]);

export const CBS_SEGMENTS = Object.freeze([
  { id: 'infraclinoid-ica', label: 'Infraclinoid / Petrous-Cavernous ICA', points: 1 },
  { id: 'supraclinoid-ica', label: 'Supraclinoid ICA (ICA-T)', points: 2 },
  { id: 'prox-m1', label: 'Proximal M1 Segment', points: 2 },
  { id: 'dist-m1', label: 'Distal M1 Segment', points: 2 },
  { id: 'a1-aca', label: 'A1 ACA Segment', points: 1 },
  { id: 'm2-sup', label: 'M2 Superior Division', points: 1 },
  { id: 'm2-inf', label: 'M2 Inferior Division', points: 1 }
]);

export const ARCH_TYPES = Object.freeze([
  {
    id: 'type-1',
    label: 'Type I Arch',
    dropRule: 'All supra-aortic origins within 1x LCCA diameter below outer arch apex',
    tfaPlan: 'Standard 8F Balloon Guide Catheter (BGC) or 6F 0.088" Long Sheath over 5F Berenstein / Vert selector.',
    traPlan: 'Right/Left TRA feasible with 6F Simmons-curve guide; TFA remains fast and coaxial.'
  },
  {
    id: 'type-2',
    label: 'Type II Arch',
    dropRule: 'Innominate origin between 1x and 2x LCCA diameters below arch apex',
    tfaPlan: '6F 0.088" Long Sheath + 5F 125 cm Simmons 2 (SIM2) or Vitek coaxial telescoping to prevent prolapse.',
    traPlan: 'Right TRA advantageous for Right ICA/M1 or Bovine Left ICA; Left TRA for posterior circulation.'
  },
  {
    id: 'type-3',
    label: 'Type III Arch (Steep Take-Off)',
    dropRule: 'Innominate origin > 2x LCCA diameters below outer arch apex (high prolapse risk)',
    tfaPlan: 'High-support 6F 0.088" sheath + 5F SIM2/SIM3 + stiff 0.035" exchange wire (or dual-wire buddy) — beware BGC herniation.',
    traPlan: 'Consider Transradial (TRA) with 6F radial-specific Simmons guide for Left Bovine / Right CCA to convert acute angle to favorable turn.'
  }
]);

export const TARGET_VESSELS = Object.freeze([
  { id: 'ICA-T', name: 'ICA Terminus (ICA-T)', nominalMm: 3.5, minMm: 2.8, maxMm: 4.4, defaultCatheterId: '0.074' },
  { id: 'M1', name: 'M1 MCA Mainstem', nominalMm: 2.5, minMm: 1.9, maxMm: 3.3, defaultCatheterId: '0.068' },
  { id: 'M2-MeVO', name: 'M2 Division (MeVO)', nominalMm: 1.6, minMm: 1.1, maxMm: 2.3, defaultCatheterId: '0.043' },
  { id: 'Basilar', name: 'Basilar Artery', nominalMm: 3.2, minMm: 2.4, maxMm: 4.0, defaultCatheterId: '0.070' }
]);

export const ASPIRATION_CATHETERS = Object.freeze([
  { id: '0.074', label: '0.074" Super-Bore Distal Aspiration', idIn: 0.074, odMm: 2.24, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Large-Bore LVO' },
  { id: '0.072', label: '0.072" Large-Bore Aspiration', idIn: 0.072, odMm: 2.18, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Large-Bore LVO' },
  { id: '0.071', label: '0.071" Large-Bore Aspiration', idIn: 0.071, odMm: 2.15, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Large-Bore LVO' },
  { id: '0.070', label: '0.070" Large-Bore Aspiration', idIn: 0.07, odMm: 2.13, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Large-Bore LVO' },
  { id: '0.068', label: '0.068" Workhorse 6F Aspiration', idIn: 0.068, odMm: 2.08, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Standard LVO' },
  { id: '0.064', label: '0.064" Trackable Distal LVO Aspiration', idIn: 0.064, odMm: 1.98, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Distal M1 / Siphon' },
  { id: '0.060', label: '0.060" Medium-Bore Aspiration', idIn: 0.06, odMm: 1.88, guideMin: '0.088" 6F Sheath / 8F BGC', tier: 'Distal M1 / Prox M2' },
  { id: '0.058', label: '0.058" Distal M1 / Prox M2 Aspiration', idIn: 0.058, odMm: 1.82, guideMin: '0.088" 6F Sheath / 6F Guide', tier: 'Distal M1 / Prox M2' },
  { id: '0.055', label: '0.055" Reference 5F Distal Aspiration', idIn: 0.055, odMm: 1.73, guideMin: '0.070"-0.088" Guide', tier: 'Reference M1 / Large M2' },
  { id: '0.043', label: '0.043" MeVO M2 Aspiration Catheter', idIn: 0.043, odMm: 1.40, guideMin: '0.070"-0.088" Triaxial', tier: 'MeVO Dedicated' },
  { id: '0.035', label: '0.035" Ultra-Distal MeVO Micro-Aspiration', idIn: 0.035, odMm: 1.18, guideMin: '0.058"-0.070" Carrier', tier: 'MeVO Dedicated' }
]);

export function computeClotBurdenScore(occludedSegmentIds = []) {
  const active = new Set(occludedSegmentIds);
  let deducted = 0;
  const occludedNames = [];
  for (const seg of CBS_SEGMENTS) {
    if (active.has(seg.id)) {
      deducted += seg.points;
      occludedNames.push(`${seg.label} (-${seg.points})`);
    }
  }
  const cbs = Math.max(0, 10 - deducted);
  let burdenTier = 'Low Clot Burden (CBS 8-10)';
  let burdenClass = 'ok';
  let strategyHint = 'Short focal thrombus: high probability of First-Pass Effect via ADAPT or standard 4x20 mm stent-retriever.';

  if (cbs <= 5) {
    burdenTier = 'High Clot Burden (CBS 0-5)';
    burdenClass = 'danger';
    strategyHint =
      'Long multi-segment thrombus (Tandem/ICA-T/M1+M2). Strongly consider Balloon Guide Catheter (BGC) flow arrest + combined Solumbra/SAVE with 40 mm stent-retriever & large-bore 0.070"-0.074" aspiration.';
  } else if (cbs <= 7) {
    burdenTier = 'Moderate Clot Burden (CBS 6-7)';
    burdenClass = 'warn';
    strategyHint =
      'Moderate-length M1/M2 occlusion. Coaxial large-bore aspiration (ADAPT) or 4x30-40 mm stent-retriever under proximal aspiration.';
  }

  return { cbs, deducted, occludedNames, burdenTier, burdenClass, strategyHint };
}

export function evaluateArchAndAccess({ archType = 'type-1', isBovine = false, accessRoute = 'transfemoral', targetSide = 'left', vesselId = 'M1' }) {
  const arch = ARCH_TYPES.find((a) => a.id === archType) || ARCH_TYPES[0];
  const isPosterior = vesselId === 'Basilar';
  let complexity = 'STANDARD ACCESS';
  let complexityClass = 'ok';
  let recommendation = arch.tfaPlan;

  if (isPosterior) {
    complexity = accessRoute === 'transradial' ? 'FAVORABLE RIGHT/LEFT TRA VERTEBRAL ACCESS' : 'STANDARD TFA VERTEBRAL ACCESS';
    recommendation =
      accessRoute === 'transradial'
        ? 'Ipsilateral Right/Left Transradial 6F Benchmark / 0.071"-0.088" vertebral access avoids aortic arch navigation into dominant VA.'
        : 'TFA 6F 0.088" sheath or 6F guide to dominant V2 vertebral segment over 5F Vert/Simmons.';
  } else if (archType === 'type-3' || (isBovine && targetSide === 'left')) {
    complexity = isBovine && targetSide === 'left' ? 'BOVINE LEFT ICA / COMPLEX ARCH' : 'HIGH-TORTUOSITY TYPE III ARCH';
    complexityClass = accessRoute === 'transradial' ? 'cyan' : 'warn';
    recommendation =
      accessRoute === 'transradial'
        ? `Right Transradial (TRA) turns an acute ${isBovine ? 'Bovine' : 'Type III'} Left CCA take-off into a straight-shot upward vector using a 6F Simmons-curve guide or Walrus/Neuron MAX radial setup.`
        : `${arch.tfaPlan}${isBovine ? ' Bovine origin requires 5F SIM2/Vitek cannulation and stiff 0.035" support into distal CCA before advancing 088 sheath.' : ''}`;
  } else if (archType === 'type-2') {
    complexity = 'MODERATE TORTUOSITY (TYPE II)';
    complexityClass = 'cyan';
    recommendation = accessRoute === 'transradial' ? arch.traPlan : arch.tfaPlan;
  } else if (accessRoute === 'transradial') {
    complexity = 'TRANSRADIAL (TRA) ACCESS';
    complexityClass = 'ok';
    recommendation = arch.traPlan;
  }

  return {
    archLabel: arch.label,
    dropRule: arch.dropRule,
    isBovine,
    accessRoute,
    complexity,
    complexityClass,
    recommendation
  };
}

export function computeCatheterSizing({ vesselId = 'M1', vesselDiameterMm = 2.5, catheterId = '0.068', cbs = 7 }) {
  const vessel = TARGET_VESSELS.find((v) => v.id === vesselId) || TARGET_VESSELS[1];
  const cath = ASPIRATION_CATHETERS.find((c) => c.id === catheterId) || ASPIRATION_CATHETERS[4];

  const vMm = Math.max(0.8, Math.min(5.0, Number(vesselDiameterMm) || vessel.nominalMm));
  const idMm = Number((cath.idIn * 25.4).toFixed(2));
  const odMm = cath.odMm;

  const cvrId = Number((idMm / vMm).toFixed(2));
  const cvrOd = Number((odMm / vMm).toFixed(2));
  const lumenAreaMm2 = Number((Math.PI * Math.pow(idMm / 2, 2)).toFixed(2));
  const relativeFlowVs055 = Number(Math.pow(cath.idIn / 0.055, 4).toFixed(2));

  let matchStatus = 'OPTIMAL ASPIRATION FIT (CVR 0.65-0.85)';
  let matchClass = 'ok';
  let vacuumNote = `Catheter ID (${idMm} mm) achieves ${Math.round(cvrId * 100)}% of target ${vMm.toFixed(1)} mm lumen with ${relativeFlowVs055}x Hagen-Poiseuille vacuum flow vs 0.055" baseline.`;

  if (cvrOd >= 0.98 || cvrId > 0.88) {
    matchStatus = 'OVERSIZED — VESSEL WALL / PERFORATOR INJURY RISK';
    matchClass = 'danger';
    vacuumNote = `Catheter OD (${odMm} mm) approaches or exceeds ${vMm.toFixed(1)} mm lumen (OD/Vessel = ${cvrOd}). High risk of vasospasm, endothelial avulsion, or M2 dissection — step down catheter bore!`;
  } else if (cvrId >= 0.65 && cvrId <= 0.88) {
    matchStatus = 'OPTIMAL ASPIRATION FIT (CVR 0.65-0.88)';
    matchClass = 'ok';
  } else if (cvrId >= 0.52) {
    matchStatus = 'ACCEPTABLE / MODERATE BORE (PAIR WITH STENT-RETRIEVER)';
    matchClass = 'cyan';
    vacuumNote = `Lumen ratio ${cvrId} leaves radial clearance around thrombus. Combine vacuum aspiration with a stent-retriever pinch (Solumbra / SAVE) to prevent distal embolization.`;
  } else {
    matchStatus = 'UNDERSIZED — LOW CORKING EFFICIENCY';
    matchClass = 'warn';
    vacuumNote = `Catheter ID (${idMm} mm) fills only ${Math.round(cvrId * 100)}% of ${vMm.toFixed(1)} mm vessel (${relativeFlowVs055}x flow). Consider stepping up catheter bore or primary stent-retriever + BGC.`;
  }

  // Stent-Retriever Diameter x Length Selection
  let srDiamMm = '4.0 mm';
  let srLengthMm = cbs <= 5 ? '40 mm' : '20-30 mm';
  let microcatheter = '0.021" (150-160 cm)';
  let technique = cbs <= 5 ? 'BGC + Combined Solumbra / SAVE (Long SR + Large-Bore Aspiration)' : 'ADAPT First-Pass or Combined Stent-Retriever + Distal Aspiration';

  if (vMm >= 3.2) {
    srDiamMm = '5.0 - 6.0 mm';
    srLengthMm = cbs <= 5 ? '30 - 40 mm' : '24 - 30 mm';
    microcatheter = '0.021" or 0.027"';
    if (vesselId === 'Basilar') {
      srDiamMm = '4.0 - 5.0 mm';
      technique = 'ADAPT First-Line (0.068"-0.072") or 4-5 mm SR Rescue (avoid excess radial force on pontine perforators)';
    }
  } else if (vMm >= 2.1) {
    srDiamMm = '4.0 mm';
    srLengthMm = cbs <= 5 ? '40 mm' : '20 - 30 mm';
    microcatheter = '0.021"';
  } else {
    srDiamMm = '2.5 - 3.0 mm (Low-Profile MeVO)';
    srLengthMm = '15 - 20 mm';
    microcatheter = '0.017" (e.g., SL-10 / Headway 17)';
    technique = 'MeVO Gentle Low-Profile 3 mm SR or 0.035"-0.043" Micro-Aspiration (minimize straightening/avulsion)';
  }

  return {
    vesselId,
    vesselName: vessel.name,
    vesselDiameterMm: Number(vMm.toFixed(1)),
    catheterId: cath.id,
    catheterLabel: cath.label,
    catheterIdMm: idMm,
    catheterOdMm: odMm,
    guideMin: cath.guideMin,
    cvrId,
    cvrOd,
    lumenAreaMm2,
    relativeFlowVs055,
    matchStatus,
    matchClass,
    vacuumNote,
    srSize: `${srDiamMm} x ${srLengthMm}`,
    microcatheter,
    technique
  };
}

export function renderCbsArterialSvg(occludedIds = []) {
  const active = new Set(occludedIds);
  const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  const segColor = (id) => (active.has(id) ? 'var(--accent-rose)' : 'var(--accent-cyan)');
  const segWidth = (id, base) => (active.has(id) ? base + 2 : base);
  const segTag = (id, label, pts, x1, y1, x2, y2, lx, ly, baseW = 7) => `
    <g class="svg-interactive-region" data-cbs-seg="${esc(id)}" role="button" tabindex="0" aria-pressed="${String(active.has(id))}" aria-label="${esc(label)} (-${pts} pt)">
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${segColor(id)}" stroke-width="${segWidth(id, baseW)}" stroke-linecap="round" />
      <rect x="${lx - 34}" y="${ly - 11}" width="68" height="20" rx="5" fill="${active.has(id) ? 'var(--accent-rose-soft)' : 'var(--bg-elevated)'}" stroke="${segColor(id)}" stroke-width="1.2" />
      <text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-primary)">${esc(id === 'infraclinoid-ica' ? 'Infra-ICA -1' : id === 'supraclinoid-ica' ? 'Supra-ICA -2' : id === 'prox-m1' ? 'Prox M1 -2' : id === 'dist-m1' ? 'Dist M1 -2' : id === 'a1-aca' ? 'A1 ACA -1' : id === 'm2-sup' ? 'M2 Sup -1' : 'M2 Inf -1')}</text>
    </g>
  `;

  return `
    <svg viewBox="0 0 560 270" role="img" aria-label="Interactive Clot Burden Score Anterior Circulation Vessel Tree">
      <text x="280" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Click Vessel Segments to Toggle Occlusion (CBS 0–10)</text>
      ${segTag('infraclinoid-ica', 'Infraclinoid ICA', 1, 140, 245, 140, 175, 76, 212, 9)}
      ${segTag('supraclinoid-ica', 'Supraclinoid ICA', 2, 140, 175, 140, 110, 74, 140, 9)}
      ${segTag('a1-aca', 'A1 ACA Segment', 1, 140, 110, 82, 55, 62, 74, 6)}
      ${segTag('prox-m1', 'Proximal M1', 2, 140, 110, 255, 110, 198, 86, 8)}
      ${segTag('dist-m1', 'Distal M1', 2, 255, 110, 365, 110, 312, 86, 8)}
      ${segTag('m2-sup', 'M2 Superior Division', 1, 365, 110, 485, 58, 456, 48, 6)}
      ${segTag('m2-inf', 'M2 Inferior Division', 1, 365, 110, 485, 172, 456, 196, 6)}
      <circle cx="140" cy="110" r="5" fill="var(--accent-amber)" />
      <text x="148" y="128" font-size="9.5" fill="var(--text-muted)">ICA-T</text>
      <circle cx="365" cy="110" r="4.5" fill="var(--accent-emerald)" />
      <text x="368" y="130" font-size="9.5" fill="var(--text-muted)">M1 Bifurc</text>
    </svg>
  `;
}

export function renderArchAndCatheterSvg(archInfo, sizingInfo) {
  const archOffset = archInfo.archLabel.includes('III') ? 52 : archInfo.archLabel.includes('II') ? 28 : 8;
  const vR = Math.min(54, Math.max(18, sizingInfo.vesselDiameterMm * 13));
  const cOdR = Math.min(52, vR * sizingInfo.cvrOd);
  const cIdR = Math.min(48, vR * sizingInfo.cvrId);
  const statusColor =
    sizingInfo.matchClass === 'danger'
      ? 'var(--accent-rose)'
      : sizingInfo.matchClass === 'warn'
        ? 'var(--accent-amber)'
        : 'var(--accent-emerald)';

  return `
    <svg viewBox="0 0 640 245" role="img" aria-label="Aortic Arch Geometry and Scaled Vessel Lumen vs Aspiration Catheter Cross-Section">
      <!-- Left Panel: Aortic Arch Type -->
      <rect x="10" y="10" width="295" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
      <text x="157" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">${archInfo.archLabel}${archInfo.isBovine ? ' + Bovine Origin' : ''}</text>
      <path d="M85,220 L85,125 C85,68 215,68 215,125 L215,220" fill="none" stroke="var(--accent-rose)" stroke-width="18" stroke-linecap="round" opacity="0.45" />
      <!-- Horizontal Reference Apex Line -->
      <line x1="55" y1="82" x2="255" y2="82" stroke="var(--accent-cyan)" stroke-dasharray="4 3" stroke-width="1.2" />
      <text x="258" y="85" font-size="8.5" fill="var(--accent-cyan)">Apex</text>
      <!-- Innominate + Left CCA -->
      <line x1="120" y1="${86 + archOffset}" x2="108" y2="44" stroke="var(--text-primary)" stroke-width="7" stroke-linecap="round" />
      ${
        archInfo.isBovine
          ? `<path d="M114,${66 + archOffset * 0.5} Q136,54 146,42" fill="none" stroke="var(--accent-amber)" stroke-width="5.5" stroke-linecap="round" />`
          : `<line x1="150" y1="${82 + archOffset * 0.65}" x2="148" y2="42" stroke="var(--text-primary)" stroke-width="5.5" stroke-linecap="round" />`
      }
      <line x1="184" y1="${88 + archOffset * 0.45}" x2="196" y2="44" stroke="var(--text-primary)" stroke-width="5.5" stroke-linecap="round" />
      <text x="157" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">Route: ${archInfo.accessRoute.toUpperCase()}</text>

      <!-- Right Panel: Scaled Cross-Sectional Vessel vs Catheter Lumen -->
      <rect x="320" y="10" width="310" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
      <text x="475" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Vessel ${sizingInfo.vesselDiameterMm.toFixed(1)} mm vs ${sizingInfo.catheterId}" Bore</text>

      <circle cx="475" cy="122" r="${vR.toFixed(1)}" fill="var(--bg-primary)" stroke="var(--accent-amber)" stroke-width="3.5" />
      <circle cx="475" cy="122" r="${cOdR.toFixed(1)}" fill="var(--accent-cyan-soft)" stroke="${statusColor}" stroke-width="2.5" />
      <circle cx="475" cy="122" r="${cIdR.toFixed(1)}" fill="var(--bg-code)" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="3 2" />

      <text x="475" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text-primary)">CVR ${sizingInfo.cvrId}</text>
      <text x="475" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="${statusColor}">OD/Vessel: ${sizingInfo.cvrOd} · Flow: ${sizingInfo.relativeFlowVs055}x</text>
      <text x="475" y="218" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">SR Match: ${sizingInfo.srSize}</text>
    </svg>
  `;
}
