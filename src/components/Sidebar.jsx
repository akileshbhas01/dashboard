import React from "react";

const menuItems = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "employees", icon: "👥", label: "Employees" },
  { id: "projects",  icon: "📁", label: "Projects"  },
  { id: "tasks",     icon: "✅", label: "Tasks"      },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <div className="sidebar">
      <div className="brand">
        🚀 <span>Dashboard</span>
      </div>
      <div style={{ marginTop: 12 }}>
        {menuItems.map(function(item) {
          return (
            <div
              key={item.id}
              className={"nav-item " + (activePage === item.id ? "active" : "")}
              onClick={function() { onNavigate(item.id); }}
            >
              <span style={{ marginRight: 10 }}>{item.icon}</span>
              <span className="label">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;
