
import React, { createContext, useContext, useState } from "react";
const AppContext = createContext();

const startEmployees = [
  {
    id: 1,
    name: "Alice Johnson",
    position: "Frontend Developer",
    email: "alice@company.com",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 2,
    name: "Bob Smith",
    position: "Backend Developer",
    email: "bob@company.com",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 3,
    name: "Carol White",
    position: "UI/UX Designer",
    email: "carol@company.com",
    image: "https://i.pravatar.cc/150?img=45",
  },
];

const startProjects = [
  {
    id: 1,
    title: "Website Redesign",
    description: "Redesign the company website with a fresh modern look.",
    logo: "https://via.placeholder.com/60/60a5fa/ffffff?text=WR",
    startDate: "2025-01-01T09:00",
    endDate: "2025-06-30T18:00",
    assignedEmployees: [1, 2, 3], 
  },
];

const startTasks = [
  {
    id: 1,
    projectId: 1,
    title: "Design Homepage Mockup",
    description: "Create a Figma design for the new homepage.",
    assignedEmployee: 3,
    eta: "2025-02-15",
    images: [],
    status: "todo",
  },
  {
    id: 2,
    projectId: 1,
    title: "Setup React Project",
    description: "Initialize the React app with routing and folder structure.",
    assignedEmployee: 1,
    eta: "2025-02-10",
    images: [],
    status: "inprogress",
  },
  {
    id: 3,
    projectId: 1,
    title: "Build REST API",
    description: "Create the Node.js backend API.",
    assignedEmployee: 2,
    eta: "2025-03-01",
    images: [],
    status: "completed",
  },
];
export function AppProvider({ children }) {
  const [employees, setEmployees] = useState(startEmployees);
  const [projects, setProjects]   = useState(startProjects);
  const [tasks, setTasks]         = useState(startTasks);
  function addEmployee(newData) {
    const employeeWithId = { ...newData, id: Date.now() }; 
    setEmployees(function(oldList) {
      return [...oldList, employeeWithId]; 
    });
  }
  function updateEmployee(id, updatedData) {
    setEmployees(function(oldList) {
      return oldList.map(function(emp) {
        if (emp.id === id) {
          return { ...emp, ...updatedData };
        }
        return emp; 
      });
    });
  }
  function deleteEmployee(id) {
    setEmployees(function(oldList) {
      return oldList.filter(function(emp) {
        return emp.id !== id; 
      });
    });
  }

  function addProject(newData) {
    const projectWithId = { ...newData, id: Date.now() };
    setProjects(function(old) { return [...old, projectWithId]; });
  }

  function updateProject(id, updatedData) {
    setProjects(function(old) {
      return old.map(function(p) {
        return p.id === id ? { ...p, ...updatedData } : p;
      });
    });
  }

  function deleteProject(id) {
    setProjects(function(old) { return old.filter(function(p) { return p.id !== id; }); });
    setTasks(function(old) { return old.filter(function(t) { return t.projectId !== id; }); });
  }

  function addTask(newData) {
    const taskWithId = { ...newData, id: Date.now(), status: "todo" };
    setTasks(function(old) { return [...old, taskWithId]; });
  }

  function updateTask(id, updatedData) {
    setTasks(function(old) {
      return old.map(function(t) {
        return t.id === id ? { ...t, ...updatedData } : t;
      });
    });
  }

  function deleteTask(id) {
    setTasks(function(old) { return old.filter(function(t) { return t.id !== id; }); });
  }

  
  function moveTask(taskId, newStatus) {
    setTasks(function(old) {
      return old.map(function(t) {
        return t.id === taskId ? { ...t, status: newStatus } : t;
      });
    });
  }
  return (
    <AppContext.Provider value={{
      employees, addEmployee, updateEmployee, deleteEmployee,
      projects,  addProject,  updateProject,  deleteProject,
      tasks,     addTask,     updateTask,     deleteTask,    moveTask,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
