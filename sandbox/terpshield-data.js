/* ============================================================
   TerpShield — sample campus-safety dataset (2024 UMDPD-style logs)
   Synthetic data modeled on UMD Police public arrest & incident logs.
   ============================================================ */

// ---- LOCATION ----
const LOCATIONS = [
  { locationId: 'L01', road: 'Campus Dr',          blockNumber: 7600, zone: 'North'   },
  { locationId: 'L02', road: 'Baltimore Ave (Rt 1)', blockNumber: 7300, zone: 'East'  },
  { locationId: 'L03', road: 'Stadium Dr',         blockNumber: 4000, zone: 'Central' },
  { locationId: 'L04', road: 'Regents Dr',         blockNumber: 4200, zone: 'Central' },
  { locationId: 'L05', road: 'Knox Rd',            blockNumber: 4500, zone: 'South'   },
];

// ---- CASE ----
const CASES = [
  { caseNumber: '24-00112', reportDate: '2024-01-08', locationId: 'L02', incidentType: 'Theft' },
  { caseNumber: '24-00143', reportDate: '2024-01-19', locationId: 'L05', incidentType: 'DUI' },
  { caseNumber: '24-00210', reportDate: '2024-02-03', locationId: 'L01', incidentType: 'Assault' },
  { caseNumber: '24-00298', reportDate: '2024-03-15', locationId: 'L02', incidentType: 'Theft' },
  { caseNumber: '24-00355', reportDate: '2024-04-22', locationId: 'L03', incidentType: 'Vandalism' },
  { caseNumber: '24-00417', reportDate: '2024-05-09', locationId: 'L04', incidentType: 'Trespass' },
  { caseNumber: '24-00488', reportDate: '2024-06-27', locationId: 'L05', incidentType: 'DUI' },
  { caseNumber: '24-00531', reportDate: '2024-01-28', locationId: 'L02', incidentType: 'Theft' },
  { caseNumber: '24-00604', reportDate: '2024-07-14', locationId: 'L01', incidentType: 'Assault' },
  { caseNumber: '24-00672', reportDate: '2024-09-02', locationId: 'L03', incidentType: 'Theft' },
  { caseNumber: '24-00718', reportDate: '2024-10-19', locationId: 'L02', incidentType: 'DUI' },
  { caseNumber: '24-00765', reportDate: '2024-11-23', locationId: 'L05', incidentType: 'Trespass' },
];

// ---- ARREST ----  (arrestTime 24h; charge/sex/race)
const ARRESTS = [
  { arrestId: 'A01', caseNumber: '24-00112', arrestDate: '2024-01-08', arrestTime: '23:40', charge: 'Theft',     sex: 'Male',   race: 'White' },
  { arrestId: 'A02', caseNumber: '24-00143', arrestDate: '2024-01-19', arrestTime: '01:15', charge: 'DUI',       sex: 'Male',   race: 'Asian' },
  { arrestId: 'A03', caseNumber: '24-00210', arrestDate: '2024-02-03', arrestTime: '22:05', charge: 'Assault',   sex: 'Male',   race: 'Black' },
  { arrestId: 'A04', caseNumber: '24-00298', arrestDate: '2024-03-15', arrestTime: '02:30', charge: 'Theft',     sex: 'Female', race: 'White' },
  { arrestId: 'A05', caseNumber: '24-00355', arrestDate: '2024-04-22', arrestTime: '14:10', charge: 'Vandalism', sex: 'Male',   race: 'Hispanic' },
  { arrestId: 'A06', caseNumber: '24-00417', arrestDate: '2024-05-09', arrestTime: '21:50', charge: 'Theft',     sex: 'Male',   race: 'White' },
  { arrestId: 'A07', caseNumber: '24-00488', arrestDate: '2024-06-27', arrestTime: '00:25', charge: 'DUI',       sex: 'Male',   race: 'Black' },
  { arrestId: 'A08', caseNumber: '24-00531', arrestDate: '2024-01-28', arrestTime: '23:10', charge: 'Theft',     sex: 'Male',   race: 'Asian' },
  { arrestId: 'A09', caseNumber: '24-00604', arrestDate: '2024-07-14', arrestTime: '19:40', charge: 'Assault',   sex: 'Female', race: 'White' },
  { arrestId: 'A10', caseNumber: '24-00672', arrestDate: '2024-09-02', arrestTime: '03:05', charge: 'Theft',     sex: 'Male',   race: 'Hispanic' },
  { arrestId: 'A11', caseNumber: '24-00718', arrestDate: '2024-10-19', arrestTime: '02:50', charge: 'DUI',       sex: 'Male',   race: 'White' },
  { arrestId: 'A12', caseNumber: '24-00765', arrestDate: '2024-11-23', arrestTime: '20:15', charge: 'Trespass',  sex: 'Female', race: 'Black' },
];

// ---- DISPOSITION ----  (status: Arrest / CBE / Pending)
const DISPOSITIONS = [
  { dispositionId: 'D01', caseNumber: '24-00112', status: 'Arrest' },
  { dispositionId: 'D02', caseNumber: '24-00143', status: 'Arrest' },
  { dispositionId: 'D03', caseNumber: '24-00210', status: 'CBE' },
  { dispositionId: 'D04', caseNumber: '24-00298', status: 'Pending' },
  { dispositionId: 'D05', caseNumber: '24-00355', status: 'CBE' },
  { dispositionId: 'D06', caseNumber: '24-00417', status: 'Arrest' },
  { dispositionId: 'D07', caseNumber: '24-00488', status: 'Arrest' },
  { dispositionId: 'D08', caseNumber: '24-00531', status: 'CBE' },
  { dispositionId: 'D09', caseNumber: '24-00604', status: 'Pending' },
  { dispositionId: 'D10', caseNumber: '24-00672', status: 'Arrest' },
  { dispositionId: 'D11', caseNumber: '24-00718', status: 'Arrest' },
  { dispositionId: 'D12', caseNumber: '24-00765', status: 'CBE' },
];

/* ------------------------------------------------------------
   Entity definitions — field schema for the explorer + the
   analytical query each entity loads into the terminal.
   ------------------------------------------------------------ */
const ENTITIES = {
  Case: {
    table: 'Cases',
    fields: [
      { name: 'caseNumber',   type: 'VARCHAR(10)', key: 'PK', desc: 'Unique police report identifier' },
      { name: 'reportDate',   type: 'DATE',        desc: 'Date the incident was logged' },
      { name: 'incidentType', type: 'VARCHAR(40)', desc: 'Primary offense category' },
      { name: 'locationId',   type: 'VARCHAR(4)',  key: 'FK', desc: 'References Location.locationId' },
    ],
    sql:
`-- January 2024 incident volume by location
SELECT c.caseNumber, c.incidentType, l.road
FROM Cases c
JOIN Locations l ON c.locationId = l.locationId
WHERE MONTH(c.reportDate) = 1
ORDER BY c.reportDate;`,
    run: function () {
      const rows = CASES
        .filter(c => Number(c.reportDate.slice(5, 7)) === 1)
        .map(c => {
          const l = LOCATIONS.find(x => x.locationId === c.locationId);
          return { caseNumber: c.caseNumber, incidentType: c.incidentType, road: l ? l.road : '—' };
        });
      return {
        columns: [
          { key: 'caseNumber', label: 'caseNumber' },
          { key: 'incidentType', label: 'incidentType' },
          { key: 'road', label: 'road' },
        ],
        rows,
        finding: `<b>${rows.length} cases</b> reported in January 2024 — the highest-volume month, all clustered on Rt&nbsp;1 and the southern blocks.`,
      };
    },
  },

  Arrest: {
    table: 'Arrests',
    fields: [
      { name: 'arrestId',   type: 'VARCHAR(4)',  key: 'PK', desc: 'Unique arrest record id' },
      { name: 'caseNumber', type: 'VARCHAR(10)', key: 'FK', desc: 'References Case.caseNumber' },
      { name: 'arrestTime', type: 'TIME',        desc: 'Time of arrest (24h)' },
      { name: 'charge',     type: 'VARCHAR(40)', desc: 'Statutory charge filed' },
      { name: 'sex',        type: 'VARCHAR(10)', desc: 'Recorded sex of arrestee' },
      { name: 'race',       type: 'VARCHAR(20)', desc: 'Recorded race of arrestee' },
    ],
    sql:
`-- Most common offense among male arrestees
SELECT a.charge, COUNT(*) AS total
FROM Arrests a
WHERE a.sex = 'Male'
GROUP BY a.charge
ORDER BY total DESC;`,
    run: function () {
      const counts = {};
      ARRESTS.filter(a => a.sex === 'Male').forEach(a => { counts[a.charge] = (counts[a.charge] || 0) + 1; });
      const rows = Object.keys(counts)
        .map(charge => ({ charge, total: counts[charge] }))
        .sort((a, b) => b.total - a.total);
      const top = rows[0];
      return {
        columns: [
          { key: 'charge', label: 'charge' },
          { key: 'total', label: 'total', num: true },
        ],
        rows,
        finding: `Among male arrestees, <b>${top.charge}</b> is the most common offense with <b>${top.total} arrests</b> — nearly half of all male charges.`,
      };
    },
  },

  Disposition: {
    table: 'Dispositions',
    fields: [
      { name: 'dispositionId', type: 'VARCHAR(4)',  key: 'PK', desc: 'Unique disposition id' },
      { name: 'caseNumber',    type: 'VARCHAR(10)', key: 'FK', desc: 'References Case.caseNumber' },
      { name: 'status',        type: 'VARCHAR(12)', desc: 'Outcome — Arrest / CBE / Pending' },
    ],
    sql:
`-- Cases cleared by exception (CBE)
SELECT d.caseNumber, d.status, c.incidentType
FROM Dispositions d
JOIN Cases c ON d.caseNumber = c.caseNumber
WHERE d.status = 'CBE'
ORDER BY d.caseNumber;`,
    run: function () {
      const rows = DISPOSITIONS
        .filter(d => d.status === 'CBE')
        .map(d => {
          const c = CASES.find(x => x.caseNumber === d.caseNumber);
          return { caseNumber: d.caseNumber, status: d.status, incidentType: c ? c.incidentType : '—' };
        });
      return {
        columns: [
          { key: 'caseNumber', label: 'caseNumber' },
          { key: 'status', label: 'status' },
          { key: 'incidentType', label: 'incidentType' },
        ],
        rows,
        finding: `<b>${rows.length} cases</b> were closed as <b>CBE</b> (cleared by exception) — resolved without a formal arrest on record.`,
      };
    },
  },

  Location: {
    table: 'Locations',
    fields: [
      { name: 'locationId',  type: 'VARCHAR(4)',  key: 'PK', desc: 'Unique location id' },
      { name: 'road',        type: 'VARCHAR(60)', desc: 'Street / roadway name' },
      { name: 'blockNumber', type: 'INT',         desc: 'Hundred-block of the incident' },
      { name: 'zone',        type: 'VARCHAR(20)', desc: 'Campus patrol zone' },
    ],
    sql:
`-- Peak crime window across the campus
SELECT
  CASE
    WHEN a.arrestTime < '06:00' THEN 'Overnight 00-06'
    WHEN a.arrestTime < '12:00' THEN 'Morning 06-12'
    WHEN a.arrestTime < '18:00' THEN 'Afternoon 12-18'
    ELSE 'Evening 18-24'
  END AS crimeWindow,
  COUNT(*) AS arrests
FROM Arrests a
JOIN Cases c     ON a.caseNumber = c.caseNumber
JOIN Locations l ON c.locationId = l.locationId
GROUP BY crimeWindow
ORDER BY arrests DESC;`,
    run: function () {
      const bucket = t => {
        if (t < '06:00') return 'Overnight 00-06';
        if (t < '12:00') return 'Morning 06-12';
        if (t < '18:00') return 'Afternoon 12-18';
        return 'Evening 18-24';
      };
      const counts = {};
      ARRESTS.forEach(a => { const b = bucket(a.arrestTime); counts[b] = (counts[b] || 0) + 1; });
      const rows = Object.keys(counts)
        .map(crimeWindow => ({ crimeWindow, arrests: counts[crimeWindow] }))
        .sort((a, b) => b.arrests - a.arrests);
      const night = (counts['Evening 18-24'] || 0) + (counts['Overnight 00-06'] || 0);
      return {
        columns: [
          { key: 'crimeWindow', label: 'crimeWindow' },
          { key: 'arrests', label: 'arrests', num: true },
        ],
        rows,
        finding: `<b>${night} of ${ARRESTS.length} arrests</b> happen at night (18:00–06:00) — campus risk peaks after dark, not during class hours.`,
      };
    },
  },
};

const ENTITY_ORDER = ['Case', 'Arrest', 'Disposition', 'Location'];
