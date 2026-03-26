
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import { FormInput, FormTextarea, FormSelect } from "../components/FormInput";

const STATUS_INFO = {
  todo:       { label: "Need to Do",    bg: "#f1f5f9", color: "#475569" },
  inprogress: { label: "In Progress",   bg: "#dbeafe", color: "#1d4ed8" },
  testing:    { label: "Need for Test", bg: "#fef3c7", color: "#b45309" },
  completed:  { label: "Completed",     bg: "#d1fae5", color: "#065f46" },
  reopen:     { label: "Re-open",       bg: "#fee2e2", color: "#b91c1c" },
};

const validationSchema = yup.object({
  title:            yup.string().required("Task title is required"),
  description:      yup.string().required("Description is required"),
  projectId:        yup.string().required("Please select a project"),
  assignedEmployee: yup.string().required("Please assign an employee"),
  eta:              yup.string().required("ETA date is required"),
  status:           yup.string().required("Please select a status"),
});

function Tasks() {
  const { employees, projects, tasks, addTask, updateTask, deleteTask } = useApp();

  const [showForm, setShowForm]       = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [taskImages, setTaskImages]   = useState([]); 
  const [filterProject, setFilterProject] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({ resolver: yupResolver(validationSchema) });
  const selectedProjectId = watch("projectId");

  useEffect(function() {
    setValue("assignedEmployee", "");
  }, [selectedProjectId]);

  function getEmployeesForProject(projectId) {
    const project = projects.find(function(p) { return p.id === Number(projectId); });
    if (!project) return [];
    return employees.filter(function(emp) {
      return project.assignedEmployees?.includes(emp.id);
    });
  }

  function openAddForm() {
    setEditingTask(null);
    setTaskImages([]);
    reset({ title: "", description: "", projectId: "", assignedEmployee: "", eta: "", status: "todo" });
    setShowForm(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setTaskImages(task.images || []);
    reset({
      title:            task.title,
      description:      task.description,
      projectId:        String(task.projectId),
      assignedEmployee: String(task.assignedEmployee),
      eta:              task.eta,
      status:           task.status,
    });
    setShowForm(true);
  }
  function handleImageUpload(event) {
    const files = Array.from(event.target.files);
    files.forEach(function(file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        setTaskImages(function(current) { return [...current, e.target.result]; });
      };
      reader.readAsDataURL(file);
    });
  }
  function removeImage(index) {
    setTaskImages(function(current) {
      return current.filter(function(_, i) { return i !== index; });
    });
  }
  function onSubmit(formData) {
    const taskData = {
      title:            formData.title,
      description:      formData.description,
      projectId:        Number(formData.projectId),
      assignedEmployee: Number(formData.assignedEmployee),
      eta:              formData.eta,
      status:           formData.status,
      images:           taskImages,
    };

    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }

    setShowForm(false);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  }

  function findEmployee(id) { return employees.find(function(e) { return e.id === id; }); }
  function findProjectName(id) {
    const p = projects.find(function(p) { return p.id === id; });
    return p ? p.title : "Unknown Project";
  }

  const displayedTasks = filterProject
    ? tasks.filter(function(t) { return t.projectId === Number(filterProject); })
    : tasks;

  const projectOptions = projects.map(function(p) { return { value: p.id, label: p.title }; });

  const employeeOptions = getEmployeesForProject(selectedProjectId).map(function(emp) {
    return { value: emp.id, label: emp.name };
  });

  const statusOptions = Object.entries(STATUS_INFO).map(function([key, val]) {
    return { value: key, label: val.label };
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="fw-bold mb-1">Tasks</h2>
          <p className="text-muted">Manage tasks across all projects</p>
        </div>

        <div className="d-flex gap-2 align-items-center">
          <select
            className="form-select form-select-sm"
            style={{ width: 180 }}
            value={filterProject}
            onChange={function(e) { setFilterProject(e.target.value); }}
          >
            <option value="">All Projects</option>
            {projects.map(function(p) {
              return <option key={p.id} value={p.id}>{p.title}</option>;
            })}
          </select>

          <button className="btn btn-primary btn-sm" onClick={openAddForm}>
            + New Task
          </button>
        </div>
      </div>

      {displayedTasks.length === 0 && (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 52 }}>✅</div>
          <p className="mt-2">No tasks yet. Click "New Task" to create one!</p>
        </div>
      )}
      {displayedTasks.length > 0 && (
        <div className="card">
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>Task</th>
                  <th>Project</th>
                  <th>Assigned To</th>
                  <th>ETA</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedTasks.map(function(task) {
                  const statusInfo = STATUS_INFO[task.status] || STATUS_INFO.todo;
                  const emp = findEmployee(task.assignedEmployee);

                  return (
                    <tr key={task.id}>
                      <td>
                        <div className="fw-semibold">{task.title}</div>
                        <div className="text-muted small">
                          {task.description?.slice(0, 55)}{task.description?.length > 55 ? "..." : ""}
                        </div>
                      </td>

                      <td className="small text-muted">
                        {findProjectName(task.projectId)}
                      </td>

                      <td>
                        {emp && (
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={emp.image}
                              alt={emp.name}
                              className="avatar"
                            />
                            <span className="small">{emp.name}</span>
                          </div>
                        )}
                      </td>

                      <td className="small">{task.eta}</td>

                      <td>
                        <span
                          className="badge rounded-pill px-2 py-1"
                          style={{
                            background: statusInfo.bg,
                            color: statusInfo.color,
                            fontSize: 11,
                          }}
                        >
                          {statusInfo.label}
                        </span>
                      </td>

                      <td>
                        <div className="d-flex gap-1">
                          <button className="btn btn-sm btn-outline-info"    onClick={function() { setViewingTask(task); }}>👁</button>
                          <button className="btn btn-sm btn-outline-warning" onClick={function() { openEditForm(task); }}>✏️</button>
                          <button className="btn btn-sm btn-outline-danger"  onClick={function() { handleDelete(task.id); }}>🗑</button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        show={showForm}
        title={editingTask ? "Edit Task" : "New Task"}
        onClose={function() { setShowForm(false); }}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)}>

          <FormInput
            label="Task Title"
            name="title"
            register={register}
            errors={errors}
            placeholder="e.g. Design homepage mockup"
          />

          <FormTextarea
            label="Task Description"
            name="description"
            register={register}
            errors={errors}
          />

          <FormSelect
            label="Project"
            name="projectId"
            register={register}
            errors={errors}
            options={projectOptions}
            placeholder="Select a project first..."
          />

          <FormSelect
            label="Assign Employee"
            name="assignedEmployee"
            register={register}
            errors={errors}
            options={employeeOptions}
            placeholder={selectedProjectId ? "Select employee..." : "← Select a project first"}
          />

          <div className="row">
            <div className="col-md-6">
              <FormInput
                label="ETA (Due Date)"
                name="eta"
                type="date"
                register={register}
                errors={errors}
              />
            </div>
            <div className="col-md-6">
              <FormSelect
                label="Status"
                name="status"
                register={register}
                errors={errors}
                options={statusOptions}
                placeholder="Select status..."
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Reference Images <span className="text-muted fw-normal">(optional)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              className="form-control"
              onChange={handleImageUpload}
            />
            <div className="form-text">You can select multiple images</div>

            {taskImages.length > 0 && (
              <div className="d-flex gap-2 flex-wrap mt-2">
                {taskImages.map(function(img, i) {
                  return (
                    <div key={i} className="position-relative">
                      <img src={img} alt={"ref-" + i} className="thumb" />
                      <button
                        type="button"
                        onClick={function() { removeImage(i); }}
                        style={{
                          position: "absolute", top: -6, right: -6,
                          background: "#dc3545", color: "white",
                          border: "none", borderRadius: "50%",
                          width: 20, height: 20, fontSize: 12,
                          cursor: "pointer", lineHeight: 1,
                        }}
                      >×</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="d-flex justify-content-end gap-2 mt-2">
            <button type="button" className="btn btn-secondary" onClick={function() { setShowForm(false); }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? "Save Changes" : "Create Task"}
            </button>
          </div>

        </form>
      </Modal>

      <Modal
        show={viewingTask !== null}
        title="Task Details"
        onClose={function() { setViewingTask(null); }}
        size="lg"
      >
        {viewingTask && (function() {
          const s   = STATUS_INFO[viewingTask.status] || STATUS_INFO.todo;
          const emp = findEmployee(viewingTask.assignedEmployee);
          return (
            <div>
              <h5 className="fw-bold mb-1">{viewingTask.title}</h5>
              <p className="text-muted">{viewingTask.description}</p>
              <hr />

              <div className="row g-3">
                <div className="col-6">
                  <div className="small text-muted mb-1">Project</div>
                  <div className="fw-semibold">{findProjectName(viewingTask.projectId)}</div>
                </div>
                <div className="col-6">
                  <div className="small text-muted mb-1">Assigned To</div>
                  {emp && (
                    <div className="d-flex align-items-center gap-2">
                      <img src={emp.image} alt="" className="avatar" />
                      <span className="fw-semibold">{emp.name}</span>
                    </div>
                  )}
                </div>
                <div className="col-6">
                  <div className="small text-muted mb-1">ETA</div>
                  <div className="fw-semibold">📅 {viewingTask.eta}</div>
                </div>
                <div className="col-6">
                  <div className="small text-muted mb-1">Status</div>
                  <span className="badge px-2 py-1" style={{ background: s.bg, color: s.color }}>
                    {s.label}
                  </span>
                </div>
              </div>

              {viewingTask.images?.length > 0 && (
                <div className="mt-3">
                  <hr />
                  <div className="small text-muted mb-2">Reference Images</div>
                  <div className="d-flex gap-2 flex-wrap">
                    {viewingTask.images.map(function(img, i) {
                      return (
                        <img
                          key={i}
                          src={img}
                          alt={"ref-" + i}
                          style={{ width: 110, height: 110, objectFit: "cover", borderRadius: 8 }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Modal>

    </div>
  );
}

export default Tasks;
