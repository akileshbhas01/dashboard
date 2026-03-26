
import React, { useState } from "react";
import { useApp } from "../context/AppContext";
const COLUMNS = [
  { id: "todo",       label: "Need to Do",    textColor: "#475569", bgColor: "#f1f5f9" },
  { id: "inprogress", label: "In Progress",   textColor: "#1d4ed8", bgColor: "#dbeafe" },
  { id: "testing",    label: "Need for Test", textColor: "#b45309", bgColor: "#fef3c7" },
  { id: "completed",  label: "Completed",     textColor: "#065f46", bgColor: "#d1fae5" },
  { id: "reopen",     label: "Re-open",       textColor: "#b91c1c", bgColor: "#fee2e2" },
];

function Dashboard() {
  const { employees, projects, tasks, moveTask } = useApp();
  const [selectedProject, setSelectedProject] = useState("");
  const [draggingTaskId, setDraggingTaskId] = useState(null);

  const [hoverColumn, setHoverColumn] = useState(null);

  const visibleTasks = selectedProject
    ? tasks.filter(function(t) { return t.projectId === Number(selectedProject); })
    : tasks;

  function findEmployee(id) {
    return employees.find(function(e) { return e.id === id; });
  }

  function handleDragStart(taskId) {
    setDraggingTaskId(taskId);
  }

  function handleDragOver(e, columnId) {
    e.preventDefault(); 
    setHoverColumn(columnId);
  }

  function handleDragLeave() {
    setHoverColumn(null);
  }

  function handleDrop(columnId) {
    if (draggingTaskId !== null) {
      moveTask(draggingTaskId, columnId); 
    }
    setDraggingTaskId(null);
    setHoverColumn(null);
  }

  function handleDragEnd() {
    setDraggingTaskId(null);
    setHoverColumn(null);
  }

  return (
    <div>
    
      <h2 className="fw-bold mb-1">Dashboard</h2>
      <p className="text-muted mb-4">Welcome! </p>

      <div className="row g-3 mb-4">

        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div style={{ fontSize: 30 }}>👥</div>
            <div className="big-number" style={{ color: "#60a5fa" }}>{employees.length}</div>
            <div className="card-label">Employees</div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div style={{ fontSize: 30 }}>📁</div>
            <div className="big-number" style={{ color: "#f472b6" }}>{projects.length}</div>
            <div className="card-label">Projects</div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div style={{ fontSize: 30 }}>✅</div>
            <div className="big-number" style={{ color: "#a78bfa" }}>{tasks.length}</div>
            <div className="card-label">Total Tasks</div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div style={{ fontSize: 30 }}>🎉</div>
            <div className="big-number" style={{ color: "#34d399" }}>
              {tasks.filter(function(t) { return t.status === "completed"; }).length}
            </div>
            <div className="card-label">Completed</div>
          </div>
        </div>

      </div>
      <div className="card">

        <div
          className="card-header d-flex align-items-center justify-content-between py-3"
          style={{ background: "white", borderBottom: "1px solid #e2e8f0" }}
        >
          <span className="fw-bold">📋 Task Board</span>

          <select
            className="form-select form-select-sm"
            style={{ width: 190 }}
            value={selectedProject}
            onChange={function(e) { setSelectedProject(e.target.value); }}
          >
            <option value="">All Projects</option>
            {projects.map(function(p) {
              return <option key={p.id} value={p.id}>{p.title}</option>;
            })}
          </select>
        </div>

        <div className="card-body pt-3">
          <div className="kanban-board">

            {COLUMNS.map(function(col) {
              const columnTasks = visibleTasks.filter(function(t) {
                return t.status === col.id;
              });

              const isHovering = hoverColumn === col.id;

              return (
                <div
                  key={col.id}
                  className={"kanban-col " + (isHovering ? "drag-over" : "")}
                  onDragOver={function(e) { handleDragOver(e, col.id); }}
                  onDragLeave={handleDragLeave}
                  onDrop={function() { handleDrop(col.id); }}
                >
                  <div
                    className="kanban-col-title"
                    style={{ background: col.bgColor, color: col.textColor }}
                  >
                    {col.label}{" "}
                    <span
                      className="badge ms-1"
                      style={{ background: col.textColor, color: "white" }}
                    >
                      {columnTasks.length}
                    </span>
                  </div>

                  {columnTasks.length === 0 && (
                    <div
                      className="text-center text-muted py-3"
                      style={{ fontSize: 12 }}
                    >
                      Drop tasks here
                    </div>
                  )}

                  {columnTasks.map(function(task) {
                    const emp = findEmployee(task.assignedEmployee);
                    const isDragging = draggingTaskId === task.id;

                    return (
                      <div
                        key={task.id}
                        className={"kanban-card " + (isDragging ? "is-dragging" : "")}
                        style={{ borderLeftColor: col.textColor }}
                        draggable={true}
                        onDragStart={function() { handleDragStart(task.id); }}
                        onDragEnd={handleDragEnd}
                      >
                        <div className="fw-semibold" style={{ fontSize: 13, marginBottom: 5 }}>
                          {task.title}
                        </div>
                        {emp && (
                          <div
                            className="d-flex align-items-center gap-1"
                            style={{ fontSize: 12, marginBottom: 3 }}
                          >
                            <img
                              src={emp.image}
                              alt={emp.name}
                              style={{ width: 22, height: 22, borderRadius: "50%", objectFit: "cover" }}
                            />
                            <span className="text-muted">{emp.name}</span>
                          </div>
                        )}

                        <div style={{ fontSize: 11, color: "#94a3b8" }}>
                          📅 {task.eta || "No date set"}
                        </div>
                        {task.images && task.images.length > 0 && (
                          <img
                            src={task.images[0]}
                            alt="reference"
                            style={{
                              width: "100%",
                              height: 60,
                              objectFit: "cover",
                              borderRadius: 6,
                              marginTop: 7,
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
