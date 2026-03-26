
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import { FormInput } from "../components/FormInput";

function Employees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useApp();
  const [showForm, setShowForm]     = useState(false);

  const [editingEmp, setEditingEmp] = useState(null);

  const [viewingEmp, setViewingEmp] = useState(null);

  const [imagePreview, setImagePreview] = useState(""); 
  const [imageBase64, setImageBase64]   = useState(""); 
  const [imageError, setImageError]     = useState("");

  const validationSchema = yup.object({
    name: yup
      .string()
      .required("Name is required"),

    position: yup
      .string()
      .required("Position is required"),

    email: yup
      .string()
      .email("Please enter a valid email address")
      .required("Email is required")
      .test(
        "email-unique",
        "This email is already used by another employee",
        function(emailValue) {
          return !employees.some(function(emp) {
            const sameEmail = emp.email.toLowerCase() === emailValue?.toLowerCase();
            const differentEmployee = emp.id !== editingEmp?.id;
            return sameEmail && differentEmployee;
          });
        }
      ),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  function openAddForm() {
    setEditingEmp(null);         
    setImagePreview("");
    setImageBase64("");
    setImageError("");
    reset({ name: "", position: "", email: "" }); 
    setShowForm(true);
  }

  function openEditForm(employee) {
    setEditingEmp(employee);     
    setImagePreview(employee.image);
    setImageBase64(employee.image);
    setImageError("");
    reset({
      name:     employee.name,
      position: employee.position,
      email:    employee.email,
    });
    setShowForm(true);
  }

  function handleImageSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      setImagePreview(e.target.result);
      setImageBase64(e.target.result);
      setImageError("");
    };
    reader.readAsDataURL(file);
  }
  function onSubmit(formData) {
    if (!imageBase64) {
      setImageError("Please upload a profile image");
      return;
    }

    const employeeData = {
      name:     formData.name,
      position: formData.position,
      email:    formData.email,
      image:    imageBase64,
    };

    if (editingEmp) {
      updateEmployee(editingEmp.id, employeeData);
    } else {
      addEmployee(employeeData);
    }

    setShowForm(false);
  }
  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id);
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Employees</h2>
          <p className="text-muted">Add and manage your team members</p>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          + Add Employee
        </button>
      </div>
      {employees.length === 0 && (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 52 }}>👥</div>
          <p className="mt-2">No employees yet. Click "Add Employee" to start!</p>
        </div>
      )}
      <div className="row g-3">
        {employees.map(function(emp) {
          return (
            <div key={emp.id} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body d-flex gap-3 align-items-start">
                  <img src={emp.image} alt={emp.name} className="avatar-md" />

                  <div className="flex-grow-1">
                    <div className="fw-bold">{emp.name}</div>
                    <div className="text-muted small mb-1">{emp.position}</div>
                    <div className="text-muted small">{emp.email}</div>
                  </div>

                  <div className="d-flex flex-column gap-1">
                    <button
                      className="btn btn-sm btn-outline-info"
                      onClick={function() { setViewingEmp(emp); }}
                      title="View details"
                    >👁</button>
                    <button
                      className="btn btn-sm btn-outline-warning"
                      onClick={function() { openEditForm(emp); }}
                      title="Edit"
                    >✏️</button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={function() { handleDelete(emp.id); }}
                      title="Delete"
                    >🗑</button>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Modal
        show={showForm}
        title={editingEmp ? "Edit Employee" : "Add New Employee"}
        onClose={function() { setShowForm(false); }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>

          <FormInput
            label="Full Name"
            name="name"
            register={register}
            errors={errors}
            placeholder="e.g. Alice Johnson"
          />

          <FormInput
            label="Job Position"
            name="position"
            register={register}
            errors={errors}
            placeholder="e.g. Frontend Developer"
          />

          <FormInput
            label="Official Email"
            name="email"
            type="email"
            register={register}
            errors={errors}
            placeholder="e.g. alice@company.com"
          />

          <div className="mb-3">
            <label className="form-label fw-semibold">Profile Image</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleImageSelect}
            />
            {imageError && <div className="error-msg">{imageError}</div>}
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="thumb mt-2"
              />
            )}
          </div>

          <div className="d-flex justify-content-end gap-2 mt-3">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={function() { setShowForm(false); }}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingEmp ? "Save Changes" : "Add Employee"}
            </button>
          </div>

        </form>
      </Modal>
      <Modal
        show={viewingEmp !== null}
        title="Employee Details"
        onClose={function() { setViewingEmp(null); }}
      >
        {viewingEmp && (
          <div className="text-center py-2">
            <img
              src={viewingEmp.image}
              alt={viewingEmp.name}
              style={{ width: 100, height: 100, borderRadius: "50%", objectFit: "cover" }}
              className="mb-3"
            />
            <h5 className="fw-bold mb-1">{viewingEmp.name}</h5>
            <div className="text-muted mb-1">{viewingEmp.position}</div>
            <div className="badge bg-light text-dark border">{viewingEmp.email}</div>
          </div>
        )}
      </Modal>

    </div>
  );
}

export default Employees;
