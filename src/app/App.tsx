import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, TrendingDown, Users, Heart, FileText, TrendingUp, Clock } from 'lucide-react';
import { StatCard } from './components/StatCard';
import { DatasetInfo } from './components/DatasetInfo';
import { PatientTable } from './components/PatientTable';
import { dailyData, countryData, predictionData, calculateStats } from './components/covidData';
import { patientRecords, ageDistributionData, genderDistributionData, infectionSourceData, recoveryTimeData } from './components/patientData';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function App() {
  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-1">HealthGuide Analytics Pvt. Ltd.</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">COVID-19 Early Case Analysis and Recovery Insights</h1>
              <p className="text-gray-600">Advanced visualization, contact tracing and machine learning predictions</p>
            </div>
            <div className="hidden md:block bg-gradient-to-br from-blue-500 to-indigo-600 text-white px-6 py-4 rounded-lg shadow-lg">
              <p className="text-xs font-medium opacity-90">POWERED BY</p>
              <p className="text-xl font-bold">HealthGuide</p>
              <p className="text-xs opacity-90">Analytics Pvt. Ltd.</p>
            </div>
          </div>
        </div>

        {/* Dataset Description */}
        <DatasetInfo />

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Cases"
            value={stats.totalCases}
            change={stats.casesChange}
            changeType={stats.casesChangeType as 'increase' | 'decrease'}
            icon={Activity}
            color="bg-blue-500"
          />
          <StatCard
            title="Total Deaths"
            value={stats.totalDeaths}
            change={stats.deathsChange}
            changeType={stats.deathsChangeType as 'increase' | 'decrease'}
            icon={TrendingDown}
            color="bg-red-500"
          />
          <StatCard
            title="Total Recovered"
            value={stats.totalRecovered}
            change={stats.recoveryRate}
            changeType="decrease"
            icon={Heart}
            color="bg-green-500"
          />
          <StatCard
            title="Active Cases"
            value={stats.activeCases}
            change="-12.5%"
            changeType="decrease"
            icon={Users}
            color="bg-orange-500"
          />
        </div>

        {/* Charts Grid - Temporal Analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            Temporal Trends Analysis
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cases Over Time */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Cases Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Multi-line Trend */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Cases, Deaths & Recoveries</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="cases" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="recovered" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="deaths" stackId="3" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Demographic Analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            Demographic Distribution
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Age Distribution */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Age Group Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ageDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="ageGroup" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="cases" fill="#3b82f6" name="Cases" />
                  <Bar dataKey="deaths" fill="#ef4444" name="Deaths" />
                  <Bar dataKey="recovered" fill="#10b981" name="Recovered" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Gender Distribution */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Gender Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={genderDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ gender, percentage }) => `${gender}: ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="cases"
                  >
                    {genderDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Contact Tracing & Infection Analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-600" />
            Contact Tracing & Infection Sources
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Infection Sources */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Infection Source Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={infectionSourceData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="source" type="category" tick={{ fontSize: 12 }} width={100} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recovery Time */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recovery Time Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={recoveryTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="days" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="patients" fill="#10b981" name="Patients" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Geographic Analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Geographic Distribution
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Cases by Country</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={countryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="country" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="totalCases" fill="#3b82f6" name="Total Cases" />
                <Bar dataKey="totalDeaths" fill="#ef4444" name="Total Deaths" />
                <Bar dataKey="totalRecovered" fill="#10b981" name="Total Recovered" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ML Prediction Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            Machine Learning Predictions
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">ML Prediction Model (Linear Regression)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} name="Actual Cases" />
                <Line type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} name="Predicted Cases" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Model Performance Metrics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Model Evaluation Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-4 text-center bg-gradient-to-br from-green-50 to-emerald-50">
                <p className="text-gray-600 text-sm mb-2">R² Score</p>
                <p className="text-4xl font-bold text-green-600">0.94</p>
                <p className="text-xs text-gray-500 mt-1">Excellent fit</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-center bg-gradient-to-br from-blue-50 to-cyan-50">
                <p className="text-gray-600 text-sm mb-2">Mean Squared Error</p>
                <p className="text-4xl font-bold text-blue-600">247.3</p>
                <p className="text-xs text-gray-500 mt-1">Low error rate</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-center bg-gradient-to-br from-purple-50 to-violet-50">
                <p className="text-gray-600 text-sm mb-2">Prediction Accuracy</p>
                <p className="text-4xl font-bold text-purple-600">96.2%</p>
                <p className="text-xs text-gray-500 mt-1">High confidence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Records Table */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Patient-Level Records
          </h2>
          <PatientTable patients={patientRecords} />
        </div>

        {/* Footer */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md text-center">
          <p className="text-gray-700 font-medium mb-1">HealthGuide Analytics Pvt. Ltd.</p>
          <p className="text-gray-600 text-sm">Data updated: May 5, 2026 | ML Model: Linear Regression | Dataset: 1,247,583 records</p>
          <p className="text-gray-500 text-xs mt-2">© 2026 HealthGuide Analytics. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}