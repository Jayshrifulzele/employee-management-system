import React from "react";
import { useStates } from "../hooks/useStates";
function CitiesFormFields({ formData, errors, onFieldChange }) {
    const { states } = useStates();
    return (
        <div>
            <label className="form-label fw-semibold">Cities name</label>
            <select
                className={`form-select ${errors.stateId ? "is-invalid" : ""}`}
                value={formData.stateId ?? ""}
               onChange={(e) => onFieldChange("stateId", e.target.value)}
            >
                <option value="">Select state</option>

                {states.map((state) => (
                    <option key={state.id} value={state.id}>
                        {state.name}
                    </option>
                ))}
            </select>

            <input
                type="text"
                className={`form-control mt-3 ${errors.name ? "is-invalid" : ""}`}
                placeholder="Enter state name"
                value={formData.name ?? ""}
                onChange={(e) => onFieldChange("name", e.target.value)}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>
    );
}

export default CitiesFormFields;