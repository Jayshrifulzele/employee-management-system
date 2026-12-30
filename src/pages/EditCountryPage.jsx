import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCountries } from "../hooks/useCountry";
import {validateCountryForm } from "../utils/countryValidators";
import CountryFormFields from "../components/CountryFormFields";

function EditCountryPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getCountryById, editCountry } = useCountries();

    const [formData, setFormData] = useState(null);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    // Page khulte hi cities lao: GET /api/countries/:id
    useEffect(() => {
        getCountryById(id)
            .then(setFormData)
            .catch((err) => setError(err.message));
    }, [id, getCountryById]);

    const handleFieldChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateCountryForm(formData);
        setErrors(newErrors);
        if (newErrors.name) return;

        try {
            await editCountry({ id: formData.id, name: formData.name });
            sessionStorage.setItem("CountrySuccessMessage", "Country updated successfully!");
            navigate("/countries");
        } catch (err) {
            setError(err.message);
        }
    };

    if (!formData) {
        return <p className="text-center py-5">{error || "Loading..."}</p>;
    }

    return (
        <div className="container py-4" style={{ maxWidth: "600px" }}>
            <h4 className="mb-3">Edit Country</h4>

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
                        Update
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditCountryPage;