import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAddress } from '../hooks/useAddress'
import { useEmployee } from '../hooks/useEmployee'
import { useTranslation } from 'react-i18next'

function ViewAddressPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { getAddressById } = useAddress();
    const { getEmployeeById } = useEmployee();

    const [address, setAddress] = useState(null);
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    // Page khulte hi address lao (GET /api/addresses/:id), phir uska employee (GET /api/employees/:id)
    useEffect(() => {
        getAddressById(id)
            .then((data) => {
                setAddress(data);
                return getEmployeeById(data.employeeId);
            })
            .then(setEmployee)
            .catch(() => {})   // employee na mile to naam "-" dikhega
            .finally(() => setLoading(false));
    }, [id, getAddressById, getEmployeeById]);

    if (loading) {
        return <p className="text-center text-muted py-5">Loading...</p>;
    }

    if (!address) {
        return (
            <div className="bg-light min-vh-100">
                <div className="container py-4" style={{ maxWidth: "800px" }}>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm mb-3"
                        onClick={() => navigate("/addresses")}
                    >
                        ← {t('back')}
                    </button>

                    <div className="card border border-secondary-subtle rounded-4 overflow-hidden">
                        <div className="card-body text-center text-muted py-5">
                            <p className="fw-semibold mb-0">Address not found.</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const detailsRows = [
        ["Employee", employee ? employee.name : "-"],
        ["Street", address.street],
        ["City", address.city],
        ["State", address.state],
        ["cities", address.cities],
        ["Pincode", address.pincode]
    ];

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

                {/* ADDRESS DETAILS CARD */}
                <div className="card border border-secondary-subtle rounded-4 overflow-hidden">
                    <div className="card-header bg-white py-3 px-4">
                        <h5 className="mb-0 fw-semibold">{t('addressDetails')}</h5>
                    </div>

                    <div className="card-body p-0">
                        {detailsRows.map(([label, value], index) => (
                            <div
                                key={label}
                                className={`row g-0 px-4 py-3 ${index !== detailsRows.length - 1 ? "border-bottom" : ""}`}
                            >
                                <div className="col-12 col-sm-4 small fw-semibold text-secondary text-uppercase">
                                    {label}
                                </div>
                                <div className="col-12 col-sm-8 fw-semibold">
                                    {value || "-"}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewAddressPage