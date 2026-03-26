
import React, { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  function showPage() {
    if (currentPage === "dashboard") return <Dashboard />;
    if (currentPage === "employees") return <Employees />;
    if (currentPage === "projects")  return <Projects />;
    if (currentPage === "tasks")     return <Tasks />;
    return <Dashboard />;
  }

  return (
    <AppProvider>
      <Sidebar
        activePage={currentPage}
        onNavigate={setCurrentPage}
      />
      <div className="main-content">
        {showPage()}
      </div>

    </AppProvider>
  );
}

export default App;
