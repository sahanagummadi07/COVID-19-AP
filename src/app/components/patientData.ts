export interface PatientRecord {
  patientId: string;
  birthYear: number;
  age: number;
  gender: string;
  contactNumber: string;
  location: string;
  dateConfirmed: string;
  infectionReason: string;
  infectionOrder: string;
  infectedBy: string;
  symptoms: string;
  comorbidities: string;
  hospitalized: string;
  icuRequired: string;
  ventilator: string;
  releaseDate: string;
  dateRecovered: string;
  deceasedDate: string;
  status: string;
}

export const patientRecords: PatientRecord[] = [
  {
    patientId: 'PT001',
    birthYear: 1985,
    age: 39,
    gender: 'Male',
    contactNumber: '+1-555-0101',
    location: 'New York, USA',
    dateConfirmed: '2024-03-15',
    infectionReason: 'Community transmission',
    infectionOrder: 'Secondary',
    infectedBy: 'PT045',
    symptoms: 'Fever, Cough, Fatigue',
    comorbidities: 'Diabetes',
    hospitalized: 'Yes',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '2024-03-28',
    dateRecovered: '2024-04-02',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT002',
    birthYear: 1992,
    age: 32,
    gender: 'Female',
    contactNumber: '+1-555-0102',
    location: 'California, USA',
    dateConfirmed: '2024-03-18',
    infectionReason: 'Travel history',
    infectionOrder: 'Primary',
    infectedBy: 'Unknown',
    symptoms: 'Fever, Headache, Loss of taste',
    comorbidities: 'None',
    hospitalized: 'No',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '-',
    dateRecovered: '2024-03-30',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT003',
    birthYear: 1967,
    age: 57,
    gender: 'Male',
    contactNumber: '+44-555-0103',
    location: 'London, UK',
    dateConfirmed: '2024-03-20',
    infectionReason: 'Workplace exposure',
    infectionOrder: 'Secondary',
    infectedBy: 'PT089',
    symptoms: 'Severe cough, Breathing difficulty',
    comorbidities: 'Hypertension, Asthma',
    hospitalized: 'Yes',
    icuRequired: 'Yes',
    ventilator: 'Yes',
    releaseDate: '2024-04-15',
    dateRecovered: '2024-04-20',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT004',
    birthYear: 1978,
    age: 46,
    gender: 'Female',
    contactNumber: '+91-555-0104',
    location: 'Mumbai, India',
    dateConfirmed: '2024-03-22',
    infectionReason: 'Family contact',
    infectionOrder: 'Tertiary',
    infectedBy: 'PT002',
    symptoms: 'Mild fever, Sore throat',
    comorbidities: 'None',
    hospitalized: 'No',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '-',
    dateRecovered: '2024-04-01',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT005',
    birthYear: 1955,
    age: 69,
    gender: 'Male',
    contactNumber: '+55-555-0105',
    location: 'São Paulo, Brazil',
    dateConfirmed: '2024-03-25',
    infectionReason: 'Healthcare facility',
    infectionOrder: 'Secondary',
    infectedBy: 'Healthcare worker',
    symptoms: 'High fever, Pneumonia, Weakness',
    comorbidities: 'Heart disease, Diabetes',
    hospitalized: 'Yes',
    icuRequired: 'Yes',
    ventilator: 'Yes',
    releaseDate: '-',
    dateRecovered: '-',
    deceasedDate: '2024-04-08',
    status: 'Deceased'
  },
  {
    patientId: 'PT006',
    birthYear: 1995,
    age: 29,
    gender: 'Female',
    contactNumber: '+49-555-0106',
    location: 'Berlin, Germany',
    dateConfirmed: '2024-03-28',
    infectionReason: 'Social gathering',
    infectionOrder: 'Secondary',
    infectedBy: 'PT112',
    symptoms: 'Cough, Fatigue',
    comorbidities: 'None',
    hospitalized: 'No',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '-',
    dateRecovered: '2024-04-08',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT007',
    birthYear: 1988,
    age: 36,
    gender: 'Male',
    contactNumber: '+33-555-0107',
    location: 'Paris, France',
    dateConfirmed: '2024-04-01',
    infectionReason: 'Public transport',
    infectionOrder: 'Secondary',
    infectedBy: 'Unknown',
    symptoms: 'Fever, Body aches',
    comorbidities: 'None',
    hospitalized: 'No',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '-',
    dateRecovered: '2024-04-12',
    deceasedDate: '-',
    status: 'Recovered'
  },
  {
    patientId: 'PT008',
    birthYear: 1972,
    age: 52,
    gender: 'Female',
    contactNumber: '+81-555-0108',
    location: 'Tokyo, Japan',
    dateConfirmed: '2024-04-03',
    infectionReason: 'Market visit',
    infectionOrder: 'Primary',
    infectedBy: 'Unknown',
    symptoms: 'Fever, Shortness of breath',
    comorbidities: 'Obesity',
    hospitalized: 'Yes',
    icuRequired: 'No',
    ventilator: 'No',
    releaseDate: '2024-04-16',
    dateRecovered: '2024-04-20',
    deceasedDate: '-',
    status: 'Recovered'
  }
];

export interface AgeDistribution {
  ageGroup: string;
  cases: number;
  deaths: number;
  recovered: number;
}

export const ageDistributionData: AgeDistribution[] = [
  { ageGroup: '0-18', cases: 45000, deaths: 120, recovered: 44800 },
  { ageGroup: '19-30', cases: 125000, deaths: 890, recovered: 123500 },
  { ageGroup: '31-45', cases: 185000, deaths: 2340, recovered: 181000 },
  { ageGroup: '46-60', cases: 156000, deaths: 4560, recovered: 149800 },
  { ageGroup: '61-75', cases: 98000, deaths: 8920, recovered: 87500 },
  { ageGroup: '76+', cases: 52000, deaths: 12450, recovered: 38100 },
];

export interface GenderDistribution {
  gender: string;
  cases: number;
  percentage: number;
}

export const genderDistributionData: GenderDistribution[] = [
  { gender: 'Male', cases: 352000, percentage: 53.2 },
  { gender: 'Female', cases: 305000, percentage: 46.1 },
  { gender: 'Other', cases: 4500, percentage: 0.7 },
];

export interface InfectionSource {
  source: string;
  count: number;
}

export const infectionSourceData: InfectionSource[] = [
  { source: 'Community', count: 285000 },
  { source: 'Family Contact', count: 198000 },
  { source: 'Travel', count: 87000 },
  { source: 'Workplace', count: 72000 },
  { source: 'Healthcare', count: 12000 },
  { source: 'Unknown', count: 7500 },
];

export interface RecoveryTime {
  days: string;
  patients: number;
}

export const recoveryTimeData: RecoveryTime[] = [
  { days: '1-7', patients: 125000 },
  { days: '8-14', patients: 285000 },
  { days: '15-21', patients: 195000 },
  { days: '22-30', patients: 78000 },
  { days: '31+', patients: 45000 },
];
