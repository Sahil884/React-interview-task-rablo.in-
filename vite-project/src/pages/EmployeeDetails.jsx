import { useLocation, Link } from "react-router-dom";

function EmployeeDetail() {
  const location = useLocation();
  const employee = location.state?.employee; // ✅ get passed data

  if (!employee) {
    return <p>No employee data found.</p>;
  }

  return (
    <div className="container mx-auto px-4 mt-10">
      <div className="bg-white shadow-md rounded-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Employee Detail
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-700">Name</span>
            <span className="text-gray-600">{employee.employee_name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-700">Age</span>
            <span className="text-gray-600">{employee.employee_age}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-gray-700">Salary</span>
            <span className="text-gray-600">${employee.employee_salary}</span>
          </div>
        </div>

        <Link
          to="/"
          className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default EmployeeDetail;
