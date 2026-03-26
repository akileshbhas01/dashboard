
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import { FormInput, FormTextarea, CheckboxGroup } from "../components/FormInput";

const validationSchema = yup.object({
  title: yup
    .string()
    .required("Project title is required"),

  description: yup
    .string()
    .required("Description is required"),

  startDate: yup
    .string()
    .required("Start date is required"),

  endDate: yup
    .string()
    .required("End date is required")
    .test(
      "end-after-start",
      "End date must be after start date",
      function(endValue) {
        const startValue = this.parent.startDate;
        if (!startValue || !endValue) return true;
        return new Date(endValue) > new Date(startValue);
      }
    ),
});

function Projects() {
  const { employees, projects, addProject, updateProject, deleteProject } = useApp();

  const [showForm, setShowForm]       = useState(false);
  const [editingProj, setEditingProj] = useState(null);
  const [viewingProj, setViewingProj] = useState(null);

  const [logoPreview, setLogoPreview] = useState("");
  const [logoBase64, setLogoBase64]   = useState("");
  const [logoError, setLogoError]     = useState("");
  const [assignedEmps, setAssignedEmps] = useState([]);
  const [empError, setEmpError]         = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(validationSchema) });

  function openAddForm() {
    setEditingProj(null);
    setLogoPreview(""); setLogoBase64(""); setLogoError("");
    setAssignedEmps([]); setEmpError("");
    reset({ title: "", description: "", startDate: "", endDate: "" });
    setShowForm(true);
  }
  function openEditForm(proj) {
    setEditingProj(proj);
    setLogoPreview(proj.logo); setLogoBase64(proj.logo); setLogoError("");
    setAssignedEmps(proj.assignedEmployees || []); setEmpError("");
    reset({
      title:       proj.title,
      description: proj.description,
      startDate:   proj.startDate,
      endDate:     proj.endDate,
    });
    setShowForm(true);
  }

  function handleLogoSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      setLogoPreview(e.target.result);
      setLogoBase64(e.target.result);
      setLogoError("");
    };
    reader.readAsDataURL(file);
  }

  function onSubmit(formData) {
    if (!logoBase64) {
      setLogoError("Please upload a project logo");
      return;
    }
    if (assignedEmps.length === 0) {
      setEmpError("Please assign at least one employee");
      return;
    }

    const projectData = {
      title:             formData.title,
      description:       formData.description,
      startDate:         formData.startDate,
      endDate:           formData.endDate,
      logo:              logoBase64,
      assignedEmployees: assignedEmps,
    };

    if (editingProj) {
      updateProject(editingProj.id, projectData);
    } else {
      addProject(projectData);
    }

    setShowForm(false);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this project? All its tasks will also be deleted.")) {
      deleteProject(id);
    }
  }

  const employeeOptions = employees.map(function(emp) {
    return { value: emp.id, label: emp.name };
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Projects</h2>
          <p className="text-muted">Create and manage your projects</p>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          + New Project
        </button>
      </div>

      {projects.length === 0 && (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 52 }}>📁</div>
          <p className="mt-2">No projects yet. Click "New Project" to create one!</p>
        </div>
      )}

      <div className="row g-3">
        {projects.map(function(proj) {
          const assignedEmployeeObjects = employees.filter(function(emp) {
            return proj.assignedEmployees?.includes(emp.id);
          });

          return (
            <div key={proj.id} className="col-12 col-md-6">
              <div className="card h-100">
                <div className="card-body d-flex gap-3 align-items-start">
                  <img
                    src={proj.logo}
                    alt="logo"
                    style={{ width: 54, height: 54, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
                  />

                  <div className="flex-grow-1">
                    <div className="fw-bold fs-6 mb-1">{proj.title}</div>
                    <div className="text-muted small mb-2">{proj.description}</div>

        
                    <div className="small text-muted mb-2">
                      📅 {proj.startDate?.slice(0, 10)} → {proj.endDate?.slice(0, 10)}
                    </div>

          
                    <div className="d-flex gap-1 flex-wrap">
                      {assignedEmployeeObjects.map(function(emp) {
                        return (
                          <img
                            key={emp.id}
                            src={emp.image}
                            alt={emp.name}
                            title={emp.name}
                            className="avatar"
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-1">
                    <button className="btn btn-sm btn-outline-info"    onClick={function() { setViewingProj(proj); }}>👁</button>
                    <button className="btn btn-sm btn-outline-warning" onClick={function() { openEditForm(proj); }}>✏️</button>
                    <button className="btn btn-sm btn-outline-danger"  onClick={function() { handleDelete(proj.id); }}>🗑</button>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        show={showForm}
        title={editingProj ? "Edit Project" : "New Project"}
        onClose={function() { setShowForm(false); }}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)}>

          <FormInput
            label="Project Title"
            name="title"
            register={register}
            errors={errors}
            placeholder="e.g. Website Redesign"
          />

          <FormTextarea
            label="Project Description"
            name="description"
            register={register}
            errors={errors}
          />

          <div className="row">
            <div className="col-md-6">
              <FormInput
                label="Start Date & Time"
                name="startDate"
                type="datetime-local"
                register={register}
                errors={errors}
              />
            </div>
            <div className="col-md-6">
              <FormInput
                label="End Date & Time"
                name="endDate"
                type="datetime-local"
                register={register}
                errors={errors}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Project Logo</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleLogoSelect}
            />
            {logoError && <div className="error-msg">{logoError}</div>}
            {logoPreview && (
              <img src={logoPreview} alt="logo preview" className="thumb mt-2" />
            )}
          </div>

          <CheckboxGroup
            label="Assign Employees"
            options={employeeOptions}
            value={assignedEmps}
            onChange={setAssignedEmps}
            error={empError}
          />

          <div className="d-flex justify-content-end gap-2 mt-2">
            <button type="button" className="btn btn-secondary" onClick={function() { setShowForm(false); }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingProj ? "Save Changes" : "Create Project"}
            </button>
          </div>

        </form>
      </Modal>
      <Modal
        show={viewingProj !== null}
        title="Project Details"
        onClose={function() { setViewingProj(null); }}
        size="lg"
      >
        {viewingProj && (
          <div>
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src={viewingProj.logo}
                alt="logo"
                style={{ width: 70, height: 70, borderRadius: 12, objectFit: "cover" }}
              />
              <div>
                <h5 className="fw-bold mb-1">{viewingProj.title}</h5>
                <div className="text-muted small">
                  📅 {viewingProj.startDate?.slice(0, 16).replace("T", " ")} →{" "}
                  {viewingProj.endDate?.slice(0, 16).replace("T", " ")}
                </div>
              </div>
            </div>

            <p className="text-muted">{viewingProj.description}</p>
            <hr />

            <div className="fw-semibold mb-2">Assigned Team:</div>
            <div className="d-flex gap-2 flex-wrap">
              {employees
                .filter(function(e) { return viewingProj.assignedEmployees?.includes(e.id); })
                .map(function(emp) {
                  return (
                    <div
                      key={emp.id}
                      className="d-flex align-items-center gap-2 border rounded px-2 py-1 small"
                    >
                      <img src={emp.image} alt="" className="avatar" />
                      {emp.name}
                    </div>
                  );
                })
              }
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}

export default Projects;
