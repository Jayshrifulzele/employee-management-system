import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCities } from "../hooks/useCities";
import { validateCitiesForm } from "../utils/countryValidators";
import CitiesFormFields from "../components/CitiesFormFields";

function AddCitiesPage() {
    const navigate = useNavigate();
    const { addCities } = useCities();

    const [formData, setFormData] = useState({ 
        name: "",
        stateId: "" });
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    const handleFieldChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateCitiesForm(formData);
        setErrors(newErrors);
        if (newErrors.name) return;

        try {
            await addCities(formData);
            sessionStorage.setItem("citiesSuccessMessage", "cities added successfully!");
            navigate("/cities");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container py-4" style={{ maxWidth: "600px" }}>
            <h4 className="mb-3">Add cities</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <CitiesFormFields
                    formData={formData}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                />

                <div className="mt-3 d-flex gap-2">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/cities")}>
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

export default AddCitiesPage;