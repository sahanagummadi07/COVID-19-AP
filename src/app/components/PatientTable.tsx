import { useState } from 'react';
import { PatientRecord } from './patientData';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface PatientTableProps {
  patients: PatientRecord[];
}

export function PatientTable({ patients }: PatientTableProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const toggleRow = (patientId: string) => {
    setExpandedRow(expandedRow === patientId ? null : patientId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Recovered': return 'bg-green-100 text-green-800';
      case 'Deceased': return 'bg-red-100 text-red-800';
      case 'Active': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Patient ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Age</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Gender</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date Confirmed</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.map((patient) => (
              <>
                <tr key={patient.patientId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{patient.patientId}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{patient.age}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{patient.gender}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{patient.location}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{patient.dateConfirmed}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(patient.status)}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleRow(patient.patientId)}
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      {expandedRow === patient.patientId ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </td>
                </tr>
                {expandedRow === patient.patientId && (
                  <tr>
                    <td colSpan={7} className="px-4 py-4 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Birth Year</p>
                          <p className="text-sm text-gray-900">{patient.birthYear}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Contact Number</p>
                          <p className="text-sm text-gray-900">{patient.contactNumber}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Infection Reason</p>
                          <p className="text-sm text-gray-900">{patient.infectionReason}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Infection Order</p>
                          <p className="text-sm text-gray-900">{patient.infectionOrder}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Infected By</p>
                          <p className="text-sm text-gray-900">{patient.infectedBy}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Symptoms</p>
                          <p className="text-sm text-gray-900">{patient.symptoms}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Comorbidities</p>
                          <p className="text-sm text-gray-900">{patient.comorbidities}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Hospitalized</p>
                          <p className="text-sm text-gray-900">{patient.hospitalized}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">ICU Required</p>
                          <p className="text-sm text-gray-900">{patient.icuRequired}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Ventilator</p>
                          <p className="text-sm text-gray-900">{patient.ventilator}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Release Date</p>
                          <p className="text-sm text-gray-900">{patient.releaseDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Recovery Date</p>
                          <p className="text-sm text-gray-900">{patient.dateRecovered}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-semibold mb-1">Deceased Date</p>
                          <p className="text-sm text-gray-900">{patient.deceasedDate}</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
