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

// ---- Official documents supplied by the client (Gujarat Government Gazette, Part IV-C, Apex Authority – GIDB notifications) ----
const GAZ = 'Gujarat Government Gazette Extraordinary (Part IV-C), Apex Authority – GIDB notification';
const prelim = (code, villages, gazette, notif, date, sanction) => ({ code, villages, gazette, notification: notif, date, sanction });
export const DOC_SOURCE = 'Client-supplied official gazette notifications (Drive folder “Dholera Doc”), read 2026-12-20';

const tp = (n, o) => ({ n, slug: `tp${n}`, name: `Town Planning Scheme ${n} (TP${n})`,
  draft: null, split: null, preliminary: [], villages: [], area: null, plots: null, location: null,
  zones: { residential: null, commercial: null, industrial: null }, infrastructure: null, roads: null, phases: null, proposed: null, highlights: null,
  sources: [OFFICIAL], verified: 'Based on gazette notifications supplied by the client', ...o });

export const townPlanning = [
  tp(1, { draft: 'Draft TPS-1 sanctioned by the Apex Authority — Notification SIRAA/03/2012/566-A dated 03-10-2012 (Gazette Extra No. 323, 11 Oct 2012)',
    split: '1A1, 1A2, 1A3, 1A4, 1A5, 1B',
    preliminary: [prelim('1A2', ['Kadipur', 'Ambali (Ambli)', 'Bhadiyad'], 'Extra No. 187, 30 Mar 2026', 'SIRAA/05/2026/02', '30-03-2026', 'Sanctioned without modifications')],
    villages: ['Ambli', 'Kadipur', 'Bhadiyad', 'Gogla'],
    status: 'Draft scheme sanctioned (2012). Of its sub-schemes, only Preliminary TPS 1A2 appears in the notifications supplied; the others are not covered by this data.',
    highlights: ['The draft plan lists 4 “part villages”: Ambli, Kadipur, Bhadiyad and Gogla (DSIRDA OP & FP plan)', 'Plan shows 18 m, 30 m, 45 m and 55 m TP roads and a 250 m expressway corridor (draft plan legend)'] }),
  tp(2, { draft: 'Draft TPS-2 sanctioned by the Apex Authority — Notification SIRAA/04/2012/566/B dated 03-10-2012',
    split: '2A, 2B1, 2B2, 2B3, 2B4/A, 2B4/B, 2B5/A, 2B5/B',
    preliminary: [
      prelim('2B1', ['Dholera', 'Kadipur', 'Bhadiyad', 'Bhimtalav'], 'Extra No. 188, 30 Mar 2026', 'SIRAA/06/2026/03', '30-03-2026', 'Sanctioned subject to modifications (Annexure-2: Plan & Redistribution Statement)'),
      prelim('2B2', ['Dholera', 'Gorasu'], 'Extra No. 189, 30 Mar 2026', 'SIRAA/07/2026/04', '30-03-2026', 'Sanctioned subject to modifications (Annexure-3: Plan & Redistribution Statement)'),
      prelim('2B3', ['Dholera', 'Gorasu', 'Otariya', 'Sandhida'], 'Extra No. 190, 30 Mar 2026', 'SIRAA/08/2026/05', '30-03-2026', 'Sanctioned without modifications')],
    villages: ['Dholera', 'Kadipur', 'Bhadiyad', 'Bhimtalav', 'Gorasu', 'Otariya', 'Sandhida'],
    status: 'Preliminary schemes 2B1, 2B2 and 2B3 sanctioned (30 Mar 2026). 2A, 2B4/A, 2B4/B, 2B5/A and 2B5/B are not covered by the notifications supplied.' }),
  tp(3, { draft: 'Draft TPS-3 sanctioned by the Apex Authority — Notification SIRAA/06/2013/439 dated 24-10-2013',
    split: '3A, 3B, 3C1, 3C2',
    preliminary: [
      prelim('3A', ['Dholera', 'Mundi', 'Otariya', 'Sandhida'], 'Extra No. 191, 30 Mar 2026', 'SIRAA/09/2026/06', '30-03-2026', 'Sanctioned subject to modifications (Annexure-4; the additional railway line is to be removed, as shown in Plan no. 3)'),
      prelim('3B', ['Panchi', 'Sangasar', 'Sandhida'], 'Extra No. 333, 11 Nov 2025', 'SIRAA/03/2025/001', '03-11-2025', 'Sanctioned subject to modification: road width revised from 24 m to 25 m as per the Sanctioned Development Plan')],
    villages: ['Dholera', 'Mundi', 'Otariya', 'Sandhida', 'Panchi', 'Sangasar'],
    status: 'Preliminary schemes 3A (30 Mar 2026) and 3B (3 Nov 2025) sanctioned. 3C1 and 3C2 are not covered by the notifications supplied.' }),
  tp(4, { draft: 'Draft TPS-4 sanctioned by the Apex Authority — Notification SIRAA/07/2013/440 dated 24-10-2013',
    split: '4A, 4B1, 4B2',
    preliminary: [prelim('4B1', ['Dholera', 'Mundi', 'Sandhida', 'Panchi', 'Hebatpur'], 'Extra No. 192, 30 Mar 2026', 'SIRAA/10/2026/07', '30-03-2026', 'Sanctioned without modifications')],
    villages: ['Dholera', 'Mundi', 'Sandhida', 'Panchi', 'Hebatpur'],
    status: 'Preliminary scheme 4B1 sanctioned (30 Mar 2026). 4A and 4B2 are not covered by the notifications supplied.' }),
  tp(5, { draft: 'Draft TPS-5 sanctioned by the Apex Authority — Notification SIRAA/08/2013/441 dated 24-10-2013',
    split: '5A, 5B, 5C1, 5C2',
    preliminary: [
      prelim('5A', ['Panchi', 'Hebatpur'], 'Extra No. 193, 30 Mar 2026', 'SIRAA/11/2026/08', '30-03-2026', 'Sanctioned subject to modifications (Annexure-5: Plan)'),
      prelim('5B', ['Hebatpur', 'Bavaliyari'], 'Extra No. 194, 30 Mar 2026', 'SIRAA/12/2026/09', '30-03-2026', 'Sanctioned subject to modifications (Annexure-6: Plan)')],
    villages: ['Panchi', 'Hebatpur', 'Bavaliyari'],
    area: 'Approx. 75 km² (secondary source)', plots: 'Approx. 853 plots (secondary source)',
    status: 'Preliminary schemes 5A and 5B sanctioned (30 Mar 2026). 5C1 and 5C2 are not covered by the notifications supplied.',
    highlights: ['Area/plot figures come from Wikipedia, not from the gazette — confirm with the sanctioned scheme.'], sources: [OFFICIAL, WIKI] }),
  tp(6, { draft: 'Draft TPS-6 sanctioned by the Apex Authority — Notification SIRAA/09/2013/442 dated 24-10-2013',
    split: '6A, 6B',
    preliminary: [prelim('6A', ['Hebatpur', 'Bavaliyari'], 'Extra No. 195, 30 Mar 2026', 'SIRAA/13/2026/10', '30-03-2026', 'Sanctioned without modifications')],
    villages: ['Hebatpur', 'Bavaliyari'],
    area: 'Approx. 67 km² (secondary source)', plots: 'Approx. 612 plots (secondary source)',
    status: 'Preliminary scheme 6A sanctioned (30 Mar 2026). 6B is not covered by the notifications supplied.',
    highlights: ['Area/plot figures come from Wikipedia, not from the gazette — confirm with the sanctioned scheme.'], sources: [OFFICIAL, WIKI] }),
];

export const sanctionedCount = townPlanning.reduce((n, t) => n + t.preliminary.length, 0);

// 22 village names as printed in the legend of the DSIRDA Draft TPS-1 OP & FP plan (client-supplied). Spelling follows that plan;
// the gazette spells some differently (Ambali, Bavaliyari). tps[] lists ONLY schemes whose gazette notification names the village.
const V = (name, tps, alt) => ({ name, alt: alt || null, tps });
export const villages = {
  expectedCount: 22,
  verifiedList: [
    V('Ambli', ['1A2'], 'Ambali (gazette)'), V('Bavliyari', ['5B', '6A'], 'Bavaliyari (gazette)'), V('Bhadiyad', ['1A2', '2B1']), V('Bhangadh', []),
    V('Bhimtalav', ['2B1']), V('Cher', []), V('Dholera', ['2B1', '2B2', '2B3', '3A', '4B1']), V('Gogla', [], 'Part village of Draft TPS-1 (plan)'),
    V('Gorasu', ['2B2', '2B3']), V('Hebatpur', ['4B1', '5A', '5B', '6A']), V('Kadipur', ['1A2', '2B1']), V('Khun', []),
    V('Mahadevpura', []), V('Mingalpur', []), V('Mundi', ['3A', '4B1']), V('Otariya', ['2B3', '3A']),
    V('Panchi', ['3B', '4B1', '5A']), V('Rahtalav', []), V('Sandhida', ['2B3', '3A', '3B', '4B1']), V('Sangasar', ['3B']),
    V('Sodhi', []), V('Zankhi', []),
  ],
  note: 'The 22 names are printed in the village index of the DSIRDA Draft TPS-1 OP & FP plan supplied by the client. A TP scheme is shown against a village only where a sanctioned preliminary-scheme gazette notification names it; villages with no scheme shown are simply not named in the notifications we have (not necessarily outside any scheme). Check spellings and the scheme-wise list against DICDL records.',
  sources: [DOC_SOURCE, OFFICIAL],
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
