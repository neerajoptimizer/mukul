// Dholera SIR content. Only facts that could be reached and cross-checked are filled in.
// Government sources (dholera.gujarat.gov.in, DICDL, Gujarat RERA) were not reachable from the build environment on 2026-12-15,
// so fields without a source are null and render as "Contact for Details". Do not guess; fill from official documents.
export const CHECKED = '2026-12-15';
export const WIKI = 'https://en.wikipedia.org/wiki/Dholera_Special_Investment_Region';
export const OFFICIAL = 'https://dholera.gujarat.gov.in/';

export const overview = {
  area: 'More than 920 km²', district: 'Ahmedabad district, Gujarat', distance: 'Around 100 km south-west of Ahmedabad (per secondary source)',
  authority: 'Dholera Industrial City Development Ltd (DICDL) — SPV owned 51% by Gujarat (via DSIRDA) and 49% by the Government of India (DMIC Trust), per secondary source',
  source: WIKI,
};

const tp = (n, o) => ({ n, slug: `tp${n}`, name: `Town Planning Scheme ${n} (TP${n})`, area: null, plots: null, villages: null, villageNames: null, location: null,
  zones: { residential: null, commercial: null, industrial: null }, infrastructure: null, roads: null, phases: null, status: null, proposed: null, highlights: null, maps: null,
  sources: [OFFICIAL], verified: 'Official scheme documents not accessible on ' + CHECKED, ...o });

export const townPlanning = [
  tp(1, {}), tp(2, {}), tp(3, {}), tp(4, {}),
  tp(5, { area: 'Approx. 75 km²', plots: 'Approx. 853 plots', villages: 'Spans 5 villages (names not verified)',
    status: 'One of six schemes proposed to implement the Dholera SIR Development Plan. Current implementation status: verify with DICDL.',
    highlights: ['Large plot appropriations for the authority to raise resources for public infrastructure (per secondary source)', 'Area around the gamtal reserved as green buffer zone (per secondary source)'],
    sources: [WIKI, OFFICIAL], verified: 'Secondary source (Wikipedia), checked ' + CHECKED + '; confirm with the official TP5 document' }),
  tp(6, { area: 'Approx. 67 km²', plots: 'Approx. 612 plots', villages: 'Spans 5 villages (names not verified)',
    status: 'One of six schemes proposed to implement the Dholera SIR Development Plan. Current implementation status: verify with DICDL.',
    highlights: ['Prepared with consultation of government departments and the public (per secondary source)'],
    sources: [WIKI, OFFICIAL], verified: 'Secondary source (Wikipedia), checked ' + CHECKED + '; confirm with the official TP6 document' }),
];

export const villages = {
  expectedCount: 22,
  verifiedList: [],
  discrepancy: 'A figure of about 22 villages is widely cited for Dholera SIR (and farmers from about 22 Bhal-region villages are reported to have protested the land pooling). However, the official village list could not be retrieved from DICDL / Gujarat Government sources on ' + CHECKED + ', so no village names are published here and none is assigned to a Town Planning Scheme. This will be completed from the official notified list.',
  sources: [WIKI, OFFICIAL],
};

// status: operational | partial | construction | announced | proposed
export const infrastructure = [
  { name: 'Ahmedabad–Dholera Expressway', status: 'operational', statusLabel: 'Reported open to public (2026)', detail: '109.019 km greenfield expressway connecting Ahmedabad with Dholera SIR. A secondary source reports it opened for public use in 2026 after principal construction works were completed.', source: WIKI, date: CHECKED, note: 'Confirm with NHAI / Gujarat Government.' },
  { name: 'Dholera International Airport', status: 'construction', statusLabel: 'Under construction (per secondary source)', detail: 'Greenfield airport project; commissioning/operations were reported as targeted for 2026.', source: WIKI, date: CHECKED, note: 'Check Airports Authority of India for current operational status.' },
  { name: 'Dholera Activation Area', status: 'partial', statusLabel: 'Development under DICDL', detail: 'DICDL is the SPV (51% Gujarat / 49% Government of India via DMIC Trust). The activation-area trunk infrastructure project is reported to have received approval from NICDIT.', source: WIKI, date: CHECKED, note: 'Verify package-wise progress with DICDL / NICDC.' },
  { name: 'Delhi–Mumbai Industrial Corridor (DMIC)', status: 'partial', statusLabel: 'Government corridor programme', detail: 'Dholera SIR is a node of the Delhi–Mumbai Industrial Corridor; the Government of India participates through the DMIC Trust.', source: WIKI, date: CHECKED, note: 'See NICDC for node-wise updates.' },
  { name: 'Ultra-Mega Solar Park (4,400 MW)', status: 'partial', statusLabel: 'Phase-1 (1,000 MW) under implementation', detail: 'Phase-1 of 1,000 MW is under implementation, with about 300 MW reported commissioned by Tata Power.', source: WIKI, date: CHECKED, note: 'Capacity figures change; verify with the implementing agency.' },
  { name: 'Semiconductor manufacturing', status: 'announced', statusLabel: 'Announced / reported plans', detail: 'Secondary sources report that Tata is setting up India’s first chip fabrication unit in Dholera, and that Vedanta Group had discussed a semiconductor and display fab (2023). Treat as announcements; check company and government statements for timelines.', source: WIKI, date: CHECKED, note: 'Not described as operational.' },
  { name: 'Bhimnath–Dholera freight rail link', status: 'proposed', statusLabel: 'Proposed', detail: 'A proposed railway line from Bhimnath to Dholera for freight connectivity.', source: WIKI, date: CHECKED, note: 'Proposed only; not operational.' },
  { name: 'Smart-city & utility infrastructure', status: 'proposed', statusLabel: 'Planned / phased', detail: 'Dholera is planned as a greenfield smart industrial city with planned utilities, roads and green buffers. Utility-wise status (water, power, ICT, sewerage) was not available from official sources on the check date.', source: WIKI, date: CHECKED, note: 'Request the latest DICDL progress report.' },
];
