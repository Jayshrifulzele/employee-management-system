import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAddress } from '../hooks/useAddress'
import { useEmployee } from '../hooks/useEmployee'
import { validateAddress } from '../utils/addressValidators'
import AddressFormFields from '../components/AddressFormFields'
import { useTranslation } from 'react-i18next'

const emptyForm = {
    employeeId: "",
    street: "",
    countryId: "",
    stateId: "",
    cityId: "",
    pincode: ""
}

function AddAddressPage() {
    const navigate = useNavigate();
    const { addAddress } = useAddress();
    const { employees } = useEmployee();
    const { t } = useTranslation();

    const [formData, setFormData] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    const handleFieldChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateAddress(formData);
        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(
            (message) => message !== null
        );

        if (hasErrors) return;

        try {
            await addAddress(formData);
            navigate("/addresses");
        } catch (error) {
            console.error("Error saving address:", error);
            alert(error.message || "Address is not save. Please try again.");
        }
    };

    return (
        <div className="bg-light min-vh-100">
            <div className="container py-4" style={{ maxWidth: "800px" }}>

                {/* BACK BUTTON */}
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm mb-3"
                    onClick={() => navigate("/addresses")}
                >
                    ← {t('back')}
                </button>

                {/* FORM CARD */}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="card border border-secondary-subtle rounded-4 overflow-hidden">

                        {/* HEADER */}
                        <div className="card-header bg-white py-3 px-4">
                            <h5 className="mb-0 fw-semibold">{t('addAddress')}</h5>
                        </div>

                        {/* BODY */}
                        <div className="card-body p-4">
                            <AddressFormFields
                                formData={formData}
                                errors={errors}
                                onFieldChange={handleFieldChange}
                                employeeOptions={employees}
                            />
                        </div>

                        {/* FOOTER */}
                        <div className="card-footer bg-white py-3 px-4 d-flex justify-content-start gap-2">
                            <button
                                type="button"
                                className="btn btn-outline-secondary px-4"
                                onClick={() => navigate("/addresses")}
                            >
                                {t('cancel')}
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary px-4"
                            >
                                {t('save')}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddAddressPage