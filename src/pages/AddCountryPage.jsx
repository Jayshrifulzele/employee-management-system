import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCountries } from "../hooks/useCountry";
import { validateCountryForm } from "../utils/countryValidators";
import CountryFormFields from "../components/CountryFormFields";

function AddCountryPage() {
    const navigate = useNavigate();
    const { addCountry } = useCountries();

    const [formData, setFormData] = useState({ name: "" });
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    const handleFieldChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateCountryForm(formData);
        setErrors(newErrors);
        if (newErrors.name) return;

        try {
            await addCountry(formData);
            sessionStorage.setItem("countrySuccessMessage", "country added successfully!");
            navigate("/countries");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container py-4" style={{ maxWidth: "600px" }}>
            <h4 className="mb-3">Add country</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <CountryFormFields
                    formData={formData}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                />

                <div className="mt-3 d-flex gap-2">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/countries")}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddCountryPage;