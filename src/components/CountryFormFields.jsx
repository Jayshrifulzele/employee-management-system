import React from "react";

function CountryFormFields({ formData, errors, onFieldChange }) {
    return (
        <div>
            <label className="form-label fw-semibold"> Country name</label>
            <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Enter country name"
                value={formData.name ?? ""}
                onChange={(e) => onFieldChange("name", e.target.value)}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>
    );
}

export default CountryFormFields;