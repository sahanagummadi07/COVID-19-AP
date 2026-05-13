import { Database, FileText, Calendar, MapPin, Activity, User, Phone, Link2, AlertCircle } from 'lucide-react';

export function DatasetInfo() {
  const attributes = [
    { name: 'Patient ID', icon: User, description: 'Unique identifier for each patient' },
    { name: 'Birth Year', icon: Calendar, description: 'Year of birth' },
    { name: 'Age', icon: User, description: 'Patient age in years' },
    { name: 'Gender', icon: User, description: 'Male/Female/Other' },
    { name: 'Contact Number', icon: Phone, description: 'Patient contact information' },
    { name: 'Location', icon: MapPin, description: 'Geographic region/country' },
    { name: 'Date Confirmed', icon: Calendar, description: 'Date of positive test' },
    { name: 'Infection Reason', icon: AlertCircle, description: 'Source/mode of infection' },
    { name: 'Infection Order', icon: Link2, description: 'Primary/Secondary/Tertiary case' },
    { name: 'Infected By', icon: Link2, description: 'Contact who transmitted infection' },
    { name: 'Symptoms', icon: Activity, description: 'List of reported symptoms' },
    { name: 'Comorbidities', icon: FileText, description: 'Pre-existing conditions' },
    { name: 'Hospitalization', icon: Activity, description: 'Hospital admission status' },
    { name: 'ICU Required', icon: Activity, description: 'Intensive care requirement' },
    { name: 'Ventilator', icon: Activity, description: 'Ventilator usage status' },
    { name: 'Release Date', icon: Calendar, description: 'Hospital discharge date' },
    { name: 'Date Recovered', icon: Calendar, description: 'Date of recovery' },
    { name: 'Deceased Date', icon: Calendar, description: 'Date of death (if applicable)' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Database className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Dataset Description</h2>
          <p className="text-sm text-gray-600">Patient-Level Records with Contact Tracing</p>
        </div>
      </div>

      <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-sm text-gray-700">
          This dataset contains comprehensive patient-level COVID-19 records with detailed demographic,
          clinical, temporal, and contact tracing information. Each record represents an individual patient case with
          the following attributes:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {attributes.map((attr, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="p-2 bg-white rounded shadow-sm mt-0.5">
              <attr.icon className="w-4 h-4 text-gray-600" />
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">{attr.name}</p>
              <p className="text-xs text-gray-600">{attr.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
        <p className="text-xs text-green-800">
          <span className="font-semibold">Data Quality:</span> All records have been preprocessed,
          cleaned for missing values, and validated for temporal consistency. Total records: 1,247,583
        </p>
      </div>
    </div>
  );
}
