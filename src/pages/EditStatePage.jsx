import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStates } from "../hooks/useStates";
import {validateStateForm } from "../utils/countryValidators";
import StateFormFields from "../components/StateFormFields";

function EditStatePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getStateById, editState } = useStates();

    const [formData, setFormData] = useState(null);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    // Page khulte hi cities lao: GET /api/countries/:id
    useEffect(() => {
        getStateById(id)
            .then(setFormData)
            .catch((err) => setError(err.message));
    }, [id, getStateById]);

    const handleFieldChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateStateForm(formData);
        setErrors(newErrors);
        if (newErrors.name) return;

        try {
            await editState({ id: formData.id, name: formData.name });
            sessionStorage.setItem("stateSuccessMessage", "State updated successfully!");
            navigate("/state");
        } catch (err) {
            setError(err.message);
        }
    };

    if (!formData) {
        return <p className="text-center py-5">{error || "Loading..."}</p>;
    }

    return (
        <div className="container py-4" style={{ maxWidth: "600px" }}>
            <h4 className="mb-3">Edit state</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <StateFormFields
                    formData={formData}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                />

                <div className="mt-3 d-flex gap-2">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/state")}>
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

export default EditStatePage;