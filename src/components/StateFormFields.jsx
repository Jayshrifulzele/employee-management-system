import React from "react";
import { useCountries } from "../hooks/useCountry";

function StateFormFields({ formData, errors, onFieldChange }) {
    const { countries, loading } = useCountries();

    return (
        <div>
            {/* Country dropdown */}
            <label className="form-label fw-semibold">Country</label>
            <select
                className={`form-select ${errors.countryId ? "is-invalid" : ""}`}
                value={formData.countryId ?? ""}
                onChange={(e) => onFieldChange("countryId", e.target.value)}
            >
                <option value="">Select country</option>

                {countries.map((country) => (
                    <option key={country.id} value={country.id}>
                        {country.name}
                    </option>
                ))}
            </select>

            {errors.countryId && (
                <div className="invalid-feedback">{errors.countryId}</div>
            )}

            {/* State name */}
            <label className="form-label fw-semibold mt-3">State name</label>
            <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Enter state name"
                value={formData.name ?? ""}
                onChange={(e) => onFieldChange("name", e.target.value)}
            />

            {errors.name && (
                <div className="invalid-feedback">{errors.name}</div>
            )}
        </div>
    );
}

export default StateFormFields;