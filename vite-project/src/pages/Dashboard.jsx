import { useEffect, useState } from "react";
import axios from "axios";
import EmployeeCard from "../components/EmployeeCard";
import { getInitials } from "../utils";
import { useNavigate } from "react-router-dom";

function App() {
  const [Employees, setEmployees] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(
        "https://dummy.restapiexample.com/api/v1/employees",
      );
      setEmployees(response.data.data);
      setFilteredEmployees(response.data.data);
    } catch (error) {
      console.error(error, "something went wrong while fetching");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = (id) => {
    const updated = Employees.filter((emp) => emp.id !== id);
    setEmployees(updated);
    setFilteredEmployees(updated);
  };

  const handleSearch = () => {
    if (!searchId) {
      setFilteredEmployees(Employees); // show all if empty
      return;
    }

    const query = searchId.toLowerCase();

    const result = Employees.filter(
      (emp) =>
        emp.id === parseInt(query, 10) || // match ID
        emp.employee_name.toLowerCase().includes(query), // match name
    );

    setFilteredEmployees(result);
  };

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id],
    );
  };

  const handleBulkDelete = () => {
    const updated = Employees.filter((emp) => !selectedIds.includes(emp.id));
    setEmployees(updated);
    setFilteredEmployees(updated);
    setSelectedIds([]); // clear selection
  };

  return (
    <>
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Employee Dashboard</h1>
          <p className="text-sm">
            Manage, Search, Edit & Delete Employee Records
          </p>
        </div>
      </header>

      {/* <!-- Search Section --> */}
      <section className="container mx-auto px-4 mt-6">
        <div className="bg-white p-4 rounded-lg shadow-md flex gap-2 items-center">
          <input
            type="text"
            placeholder="Search by Employee ID..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchId}
            onChange={(e) => {
              setSearchId(e.target.value);
            }}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
        <p className="mt-2 text-gray-600 text-sm">
          Enter an employee ID to quickly find their details.
        </p>
      </section>

      {/* <!-- Employee Cards Section --> */}
      <section className="container mx-auto px-4 mt-8">
        <h2 className="text-xl font-semibold mb-4">Employee List</h2>
        <p className="text-gray-600 mb-6">
          Click on a card to view full details. Use edit/delete buttons for
          actions.
        </p>

        <div className="flex justify-end mb-4">
          {selectedIds.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Delete Selected ({selectedIds.length})
            </button>
          )}
        </div>

        {/* <!-- Grid of Cards --> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              id={employee.id}
              name={employee.employee_name}
              salary={employee.employee_salary}
              age={employee.employee_age}
              profileImg={employee.profile_image}
              initials={getInitials(employee.employee_name)}
              onDelete={handleDelete}
              onSelect={handleSelect}
              isSelected={selectedIds.includes(employee.id)}
              onClick={
                () =>
                  navigate(`/employee/${employee.id}`, { state: { employee } }) // ✅ fixed
              }
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
