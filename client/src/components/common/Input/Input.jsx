import { forwardRef } from "react";
import "./Input.css";

const Input = forwardRef(
  ({ label, error, icon, type = "text", className = "", ...props }, ref) => {
    return (
      <div className={`input-group ${error ? "input-error" : ""} ${className}`}>
        {label && <label className="input-label">{label}</label>}
        <div className="input-wrapper">
          {icon && <span className="input-icon">{icon}</span>}
          {type === "textarea" ? (
            <textarea
              ref={ref}
              className={`input-field textarea ${icon ? "has-icon" : ""}`}
              {...props}
            />
          ) : (
            <input
              ref={ref}
              type={type}
              className={`input-field ${icon ? "has-icon" : ""}`}
              {...props}
            />
          )}
        </div>
        {error && <span className="input-error-text">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
