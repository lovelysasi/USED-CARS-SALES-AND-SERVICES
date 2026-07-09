import React, { useEffect, useState } from "react";
import axios from "axios";
import { Avatar } from "flowbite-react";
import {
ResponsiveContainer,
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
} from "recharts";

const Patients = () => {
const [patient, setPatient] = useState(null);

useEffect(() => {
fetchPatient();
}, []);

const fetchPatient = async () => {
try {
const response = await axios.get(
"https://fedskillstest.coalitiontechnologies.workers.dev/",
{
auth: {
username: "coalition",
password: "skills-test",
},
}
);

  const jessica = response.data.find(
    (item) => item.name === "Jessica Taylor"
  );

  setPatient(jessica);
  
} catch (error) {
  console.error("Error fetching patient:", error);
  
}

};

const chartData =
patient?.diagnosis_history?.slice(-6).map((item) => ({
month: `${item.month.slice(0, 3)} ${item.year}`,
systolic: item.blood_pressure.systolic.value,
diastolic: item.blood_pressure.diastolic.value,
})) || [];

const latestDiagnosis =
patient?.diagnosis_history[
patient?.diagnosis_history.length - 1
];

return ( <div className="min-h-screen bg-gray-100 p-6"> <div className="grid lg:grid-cols-3 gap-6">


    {/* Center Section */}
    <div className="lg:col-span-2 space-y-6">

      {/* Blood Pressure Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">
          Diagnosis History
        </h2>

        <div className="bg-pink-50 rounded-xl p-4">
          <h3 className="font-semibold mb-4">
            Blood Pressure
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#E879A0"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#6366F1"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Vitals */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">

          <div className="bg-blue-50 p-4 rounded-xl">
            <p className="text-gray-500 text-sm">
              Respiratory Rate
            </p>

            <h3 className="text-3xl font-bold">
              {latestDiagnosis?.respiratory_rate?.value}
            </h3>

            <p className="text-blue-500 text-sm">
              {latestDiagnosis?.respiratory_rate?.levels}
            </p>
          </div>

          <div className="bg-orange-50 p-4 rounded-xl">
            <p className="text-gray-500 text-sm">
              Temperature
            </p>

            <h3 className="text-3xl font-bold">
              {latestDiagnosis?.temperature?.value}
            </h3>

            <p className="text-orange-500 text-sm">
              {latestDiagnosis?.temperature?.levels}
            </p>
          </div>

          <div className="bg-red-50 p-4 rounded-xl">
            <p className="text-gray-500 text-sm">
              Heart Rate
            </p>

            <h3 className="text-3xl font-bold">
              {latestDiagnosis?.heart_rate?.value}
            </h3>

            <p className="text-red-500 text-sm">
              {latestDiagnosis?.heart_rate?.levels}
            </p>
          </div>

        </div>
      </div>

      {/* Diagnostic List */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">
          Diagnostic List
        </h2>

        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-3">Problem</th>
              <th className="text-left p-3">Description</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {patient?.diagnostic_list?.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.description}</td>
                <td className="p-3">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Right Profile */}
    <div className="bg-white rounded-2xl shadow p-6 h-fit">

      <div className="flex flex-col items-center">
        <Avatar
          size="xl"
          rounded
          placeholderInitials="JT"
        />

        <h2 className="text-xl font-bold mt-4">
          {patient?.name}
        </h2>
      </div>

      <div className="mt-6 space-y-4">

        <div>
          <p className="text-gray-500 text-sm">
            Date of Birth
          </p>
          <p>{patient?.date_of_birth}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Gender
          </p>
          <p>{patient?.gender}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Phone Number
          </p>
          <p>{patient?.phone_number}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Emergency Contact
          </p>
          <p>{patient?.emergency_contact}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Insurance Provider
          </p>
          <p>{patient?.insurance_type}</p>
        </div>

      </div>

      <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg mt-6">
        Show All Information
      </button>

      <div className="mt-8">
        <h2 className="font-bold mb-3">
          Lab Results
        </h2>

        <div className="space-y-2">
          {patient?.lab_results?.map((result, index) => (
            <div
              key={index}
              className="bg-gray-100 p-3 rounded-lg"
            >
              {result}
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
</div>


);
};

export default Patients;
