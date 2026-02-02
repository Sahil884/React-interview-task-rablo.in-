import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import EmployeeDetail from "./pages/EmployeeDetails";

function App() {
  return (
    <>
      <Routes>
        {/* Dashboard route */}
        <Route path="/" element={<Dashboard />} />

        {/* Employee detail route */}
        <Route path="/employee/:id" element={<EmployeeDetail />} />
      </Routes>
    </>
  );
}

export default App;
