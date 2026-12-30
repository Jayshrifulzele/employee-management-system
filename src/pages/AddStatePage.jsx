import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStates } from "../hooks/useStates";
import { validateStateForm } from "../utils/countryValidators";
import StateFormFields from "../components/StateFormFields";

function AddStatePage() {
    const navigate = useNavigate();
    const { addState } = useStates();

    const [formData, setFormData] = useState({ 
        name: "" ,
        countryId: ""
    });
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    const handleFieldChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateStateForm(formData);
        setErrors(newErrors);
        if (newErrors.name) return;

        try {
            await addState(formData);
            sessionStorage.setItem("stateSuccessMessage", "State added successfully!");
            navigate("/state");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container py-4" style={{ maxWidth: "600px" }}>
            <h4 className="mb-3">Add state</h4>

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
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddStatePage;