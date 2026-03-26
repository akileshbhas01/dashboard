
import React from "react";

function Modal({ show, title, onClose, children, size }) {
  if (!show) {
    return null;
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1050,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        onClick={function(e) { e.stopPropagation(); }}
        style={{
          width: "95%",
          maxWidth: size === "lg" ? 680 : 500,
        }}
      >
        <div className="modal-content rounded-3">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">{title}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            />
          </div>
          <div className="modal-body">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
