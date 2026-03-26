import React from "react";
export function FormInput({ label, name, register, errors, type, placeholder }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <input
        type={type || "text"}
        placeholder={placeholder || ""}
        className={"form-control " + (errors[name] ? "is-invalid" : "")}
        {...register(name)}
      />
      {errors[name] && (
        <div className="invalid-feedback">{errors[name].message}</div>
      )}
    </div>
  );
}
export function FormTextarea({ label, name, register, errors, rows }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <textarea
        rows={rows || 3}
        className={"form-control " + (errors[name] ? "is-invalid" : "")}
        {...register(name)}
      />
      {errors[name] && (
        <div className="invalid-feedback">{errors[name].message}</div>
      )}
    </div>
  );
}

export function FormSelect({ label, name, register, errors, options, placeholder }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <select
        className={"form-select " + (errors[name] ? "is-invalid" : "")}
        {...register(name)}
      >
        <option value="">{placeholder || "Select..."}</option>
        {options.map(function(opt) {
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
      {errors[name] && (
        <div className="invalid-feedback">{errors[name].message}</div>
      )}
    </div>
  );
}

export function CheckboxGroup({ label, options, value, onChange, error }) {

  function handleCheck(optionValue) {
    const id = Number(optionValue);
    if (value.includes(id)) {
      onChange(value.filter(function(v) { return v !== id; }));
    } else {
      onChange([...value, id]);
    }
  }

  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <div
        className="border rounded p-2"
        style={{ maxHeight: 140, overflowY: "auto" }}
      >
        {options.length === 0 && (
          <p className="text-muted small mb-0">No employees available</p>
        )}
        {options.map(function(opt) {
          return (
            <div className="form-check" key={opt.value}>
              <input
                type="checkbox"
                className="form-check-input"
                id={"cb-" + opt.value}
                checked={value.includes(opt.value)}
                onChange={function() { handleCheck(opt.value); }}
              />
              <label className="form-check-label" htmlFor={"cb-" + opt.value}>
                {opt.label}
              </label>
            </div>
          );
        })}
      </div>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
