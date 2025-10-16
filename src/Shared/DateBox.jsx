import React from "react";
import { DatePicker } from "@progress/kendo-react-dateinputs";
const DateInput = ({
    label,
    name,
    value,
    onChange,
    required = false,
    error = "",
    id,
    min,
    max,
    disabled = false,
}) => {
    return (
        <div className="form-floating mb-3 position-relative">
            <DatePicker
                id={id || name}
                name={name}
                value={value}
                onChange={(e) => onChange({ target: { name, value: e.value } })}
                min={min}
                max={max}
                disabled={disabled}
                format="dd-MM-yyyy"
                className={`form-control ${error ? "is-invalid" : ""}`}
            />
            <label htmlFor={id || name} style={{ top: "7px", left: "12px", display: "inline-block", height: "26px", background: "#fff", padding: "5px" }}>
                {label} {required && <strong className=" text-danger">*</strong>}
            </label>
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    );
};

export default DateInput;
