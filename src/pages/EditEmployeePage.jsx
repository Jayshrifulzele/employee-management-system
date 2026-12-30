import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEmployee } from "../hooks/useEmployee";
import { calculateAge } from "../utils/formatters";
import { validateEmployee } from "../utils/employeeValidators";
import EmployeeFormFields from "../components/EmployeeFormFields";
import { useTranslation } from 'react-i18next'


function EditEmployeePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const { getEmployeeById, editEmployee } = useEmployee();

    const [existingEmployee, setExistingEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");
    const [saving, setSaving] = useState(false);

    // Page khulte hi employee lao: GET /api/employees/:id
    useEffect(() => {
        getEmployeeById(id)
            .then((employee) => {
                setExistingEmployee(employee);
                setFormData(employee);
            })
            .catch(() => setExistingEmployee(null))
            .finally(() => setLoading(false));
    }, [id, getEmployeeById]);

    const handleFieldChange = (name, value) => {
        setSubmitError("");

        if (name === "dob") {
            setFormData((prev) => ({
                ...prev,
                dob: value,
                age: calculateAge(value),
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateEmployee(formData);
        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(
            (message) => message !== null
        );

        if (hasErrors) return;

        setSubmitError("");

        try {
            setSaving(true);

            await editEmployee({
                ...existingEmployee,
                ...formData,
            });

            sessionStorage.setItem(
                "employeeSuccessMessage",
                "Employee updated successfully!"
            );

            navigate("/employees");
        } catch (err) {
            setSubmitError(
                err.message || "Failed to update employee. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="text-center text-muted py-5">Loading...</p>;
    }

    if (!existingEmployee) {
        return (
            <div className="bg-light min-vh-100">
                <div className="container py-4" style={{ maxWidth: "800px" }}>
                    <div className="card border border-secondary-subtle rounded-4 overflow-hidden">
                        <div className="card-body text-center py-5">
                            <p className="fw-semibold text-muted mb-3">Employee not found.</p>

                            <button
                                type="button"
                                className="btn btn-outline-secondary px-4"
                                onClick={() => navigate("/employees")}
                            >
                                {t('back')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100">
            <div className="container py-4" style={{ maxWidth: "800px" }}>

                {/* BACK BUTTON */}
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm mb-3"
                    onClick={() => navigate("/employees")}
                    disabled={saving}
                >
                    ← {t('back')}
                </button>

                {/* FORM CARD */}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="card border border-secondary-subtle rounded-4 overflow-hidden">

                        {/* HEADER */}
                        <div className="card-header bg-white py-3 px-4">
                            <h5 className="mb-0 fw-semibold">{t('editEmployee')}</h5>
                        </div>

                        {/* BODY */}
                        <div className="card-body p-4">
                            {submitError && (
                                <div className="alert alert-danger alert-dismissible" role="alert">
                                    {submitError}
                                    <button
                                        type="button"
                                        className="btn-close"
                                        aria-label="Close"
                                        onClick={() => setSubmitError("")}
                                    ></button>
                                </div>
                            )}

                            <EmployeeFormFields
                                formData={formData}
                                errors={errors}
                                onFieldChange={handleFieldChange}
                                isEdit={true}
                            />

                            <div className="mt-3">
  <label className="form-label fw-semibold">Login password</label>
  <input
    type="password"
    className="form-control"
    autoComplete="new-password"
    value={formData.password || ""}
    onChange={(e) => handleFieldChange("password", e.target.value)}
  />
</div>
                        </div>

                        {/* FOOTER */}
                        <div className="card-footer bg-white py-3 px-4 d-flex justify-content-start gap-2">
                            <button
                                type="button"
                                className="btn btn-outline-secondary px-4"
                                onClick={() => navigate("/employees")}
                                disabled={saving}
                            >
                                {t('cancel')}
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary px-4"
                                disabled={saving}
                            >
                                {saving ? t('updating') : t('update')}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditEmployeePage;