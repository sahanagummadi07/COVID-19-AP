export interface DailyData {
  date: string;
  cases: number;
  deaths: number;
  recovered: number;
  active: number;
}

export interface CountryData {
  country: string;
  totalCases: number;
  totalDeaths: number;
  totalRecovered: number;
}

export interface PredictionData {
  date: string;
  actual: number;
  predicted: number;
}

export const dailyData: DailyData[] = [
  { date: '2024-01-01', cases: 45000, deaths: 890, recovered: 42000, active: 2110 },
  { date: '2024-02-01', cases: 52000, deaths: 1050, recovered: 48500, active: 2450 },
  { date: '2024-03-01', cases: 48000, deaths: 920, recovered: 45200, active: 1880 },
  { date: '2024-04-01', cases: 41000, deaths: 780, recovered: 38900, active: 1320 },
  { date: '2024-05-01', cases: 38000, deaths: 710, recovered: 36100, active: 1190 },
  { date: '2024-06-01', cases: 35000, deaths: 650, recovered: 33500, active: 850 },
  { date: '2024-07-01', cases: 32000, deaths: 590, recovered: 30800, active: 610 },
  { date: '2024-08-01', cases: 29000, deaths: 530, recovered: 28100, active: 370 },
  { date: '2024-09-01', cases: 27500, deaths: 490, recovered: 26700, active: 310 },
  { date: '2024-10-01', cases: 26000, deaths: 460, recovered: 25300, active: 240 },
  { date: '2024-11-01', cases: 24800, deaths: 440, recovered: 24100, active: 260 },
  { date: '2024-12-01', cases: 23500, deaths: 420, recovered: 22900, active: 180 },
  { date: '2025-01-01', cases: 22000, deaths: 390, recovered: 21400, active: 210 },
  { date: '2025-02-01', cases: 21000, deaths: 370, recovered: 20500, active: 130 },
  { date: '2025-03-01', cases: 20500, deaths: 360, recovered: 20000, active: 140 },
  { date: '2025-04-01', cases: 19800, deaths: 340, recovered: 19350, active: 110 },
];

export const countryData: CountryData[] = [
  { country: 'USA', totalCases: 6500000, totalDeaths: 125000, totalRecovered: 6200000 },
  { country: 'India', totalCases: 5800000, totalDeaths: 98000, totalRecovered: 5600000 },
  { country: 'Brazil', totalCases: 4200000, totalDeaths: 87000, totalRecovered: 4000000 },
  { country: 'UK', totalCases: 3100000, totalDeaths: 65000, totalRecovered: 2950000 },
  { country: 'Germany', totalCases: 2800000, totalDeaths: 52000, totalRecovered: 2700000 },
  { country: 'France', totalCases: 2650000, totalDeaths: 48000, totalRecovered: 2550000 },
];

export const predictionData: PredictionData[] = [
  { date: '2024-09-01', actual: 27500, predicted: 27800 },
  { date: '2024-10-01', actual: 26000, predicted: 25900 },
  { date: '2024-11-01', actual: 24800, predicted: 24600 },
  { date: '2024-12-01', actual: 23500, predicted: 23400 },
  { date: '2025-01-01', actual: 22000, predicted: 22200 },
  { date: '2025-02-01', actual: 21000, predicted: 21100 },
  { date: '2025-03-01', actual: 20500, predicted: 20300 },
  { date: '2025-04-01', actual: 19800, predicted: 19500 },
  { date: '2025-05-01', actual: 0, predicted: 18800 },
  { date: '2025-06-01', actual: 0, predicted: 18200 },
  { date: '2025-07-01', actual: 0, predicted: 17600 },
];

export const calculateStats = () => {
  const latest = dailyData[dailyData.length - 1];
  const previous = dailyData[dailyData.length - 2];

  const totalCases = dailyData.reduce((sum, day) => sum + day.cases, 0);
  const totalDeaths = dailyData.reduce((sum, day) => sum + day.deaths, 0);
  const totalRecovered = dailyData.reduce((sum, day) => sum + day.recovered, 0);

  const casesChange = ((latest.cases - previous.cases) / previous.cases * 100).toFixed(1);
  const deathsChange = ((latest.deaths - previous.deaths) / previous.deaths * 100).toFixed(1);
  const recoveryRate = ((totalRecovered / totalCases) * 100).toFixed(1);

  return {
    totalCases: totalCases.toLocaleString(),
    totalDeaths: totalDeaths.toLocaleString(),
    totalRecovered: totalRecovered.toLocaleString(),
    activeCases: latest.active.toLocaleString(),
    casesChange: `${casesChange > 0 ? '+' : ''}${casesChange}%`,
    deathsChange: `${deathsChange > 0 ? '+' : ''}${deathsChange}%`,
    recoveryRate: `${recoveryRate}%`,
    casesChangeType: parseFloat(casesChange) >= 0 ? 'increase' : 'decrease',
    deathsChangeType: parseFloat(deathsChange) >= 0 ? 'increase' : 'decrease',
  };
};
