import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployee } from '../hooks/useEmployee'
import { useAddress } from '../hooks/useAddress'
import { formatCurrency } from "../utils/formatters"
import { useTranslation } from 'react-i18next'

function ViewEmployeePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getEmployeeById } = useEmployee();
    const { addresses } = useAddress();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    // Page khulte hi employee lao: GET /api/employees/:id
    useEffect(() => {
        getEmployeeById(id)
            .then(setEmployee)
            .catch(() => setEmployee(null))
            .finally(() => setLoading(false));
    }, [id, getEmployeeById]);
    const { t } = useTranslation();

    // Generate employee initials
    const employeeInitials = employee?.name
        ?.trim()
        .split(/\s+/)
        .map(word => word.charAt(0))
        .join("")
        .toUpperCase();

    // Find all addresses associated with the employee
    const employeeAddresses = employee
        ? addresses.filter(
            (address) => String(address.employeeId) === String(employee.id)
        )
        : [];

    const backButton = (
        <button
            type="button"
            className="btn btn-white bg-white border btn-sm px-3 mb-3"
            onClick={() => navigate("/employees")}
        >
            <i className="bi bi-arrow-left me-2"></i>
            {t('back')}
        </button>
    );

    if (loading) {
        return <p className="text-center text-muted py-5">Loading...</p>;
    }

    if (!employee) {
        return (
            <div className="container-fluid bg-light min-vh-100 p-3 p-md-4">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-8">
                        {backButton}
                        <div className="card border shadow-sm rounded-3">
                            <div className="card-body text-center text-secondary py-5">
                                <i className="bi bi-person-x display-5 d-block mb-2"></i>
                                <p className="fw-semibold mb-0">
                                    {t('EmployeeNotFound')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const detailRows = [
        { label: t('name'), value: employee.name, icon: "bi-person" },
        { label: t('dob'), value: employee.dob, icon: "bi-calendar3" },
        { label: t('age'), value: employee.age, icon: "bi-hourglass-split" },
        { label: t('salary'), value: formatCurrency(employee.salary), icon: "bi-wallet2" },
        { label: t('email'), value: employee.email, icon: "bi-envelope" },
        { label: t('department'), value: employee.department, icon: "bi-building" },
        { label: t('city'), value: employee.city, icon: "bi-geo-alt" },
    ];

    return (
        <div className="container-fluid bg-light min-vh-100 p-3 p-md-4">
            <div className="row justify-content-center">
                <div className="col-12 col-lg-10 col-xl-8">
                    {backButton}

                    {/* Profile header */}
                    <div className="card border shadow-sm rounded-3 mb-4">
                        <div className="card-body p-4 d-flex flex-column flex-sm-row align-items-center text-center text-sm-start gap-3">
                            <div className="rounded-circle bg-primary-subtle text-primary-emphasis fs-2 fw-semibold p-4 lh-1">
                                {employeeInitials || "?"}
                            </div>

                            <div className="mw-100">
                                <h4 className="fw-bold text-dark mb-1 text-break">
                                    {employee.name}
                                </h4>
                                <p className="text-secondary small mb-2 text-break">
                                    <i className="bi bi-envelope me-2"></i>
                                    {employee.email || "-"}
                                </p>
                                <span className="badge bg-light text-dark border fw-medium">
                                    {employee.department || "-"}
                                </span>
                            </div>
                        </div>

                        {/* Employee details */}
                        <div className="border-top py-3 px-4 d-flex align-items-center gap-3">
                            <span className="bg-primary-subtle text-primary rounded-3 px-2 py-1 fs-5">
                                <i className="bi bi-person-vcard"></i>
                            </span>
                            <h5 className="mb-0 fw-semibold">{t('employeeDetails')}</h5>
                        </div>

                        <div className="card-body px-4 pt-0 pb-4">
                            <div className="row g-3">
                                {detailRows.map(({ label, value, icon }) => (
                                    <div className="col-12 col-md-6" key={icon}>
                                        <div className="border rounded-3 p-3 h-100">
                                            <div className="small text-secondary text-uppercase fw-medium mb-1">
                                                <i className={`bi ${icon} text-primary me-2`}></i>
                                                {label}
                                            </div>
                                            <div className="fw-semibold text-dark text-break">
                                                {value ?? "-"}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="card border shadow-sm rounded-3 overflow-hidden">
                        <div className="card-header bg-white py-3 px-4 d-flex align-items-center gap-3">
                            <span className="bg-primary-subtle text-primary rounded-3 px-2 py-1 fs-5">
                                <i className="bi bi-house"></i>
                            </span>
                            <h5 className="mb-0 fw-semibold flex-grow-1">{t('addresses')}</h5>
                            <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis">
                                {employeeAddresses.length}
                            </span>
                        </div>

                        {employeeAddresses.length > 0 ? (
                            <ul className="list-group list-group-flush">
                                {employeeAddresses.map((address) => (
                                    <li
                                        key={address.id}
                                        className="list-group-item px-4 py-3 d-flex gap-3"
                                    >
                                        <i className="bi bi-geo-alt-fill text-primary"></i>
                                        <div className="text-break">
                                            <div className="fw-semibold">{address.street}</div>
                                            <div className="text-secondary small">
                                                {address.city}, {address.state}, {address.cities} - {address.pincode}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="card-body text-center text-secondary py-5">
                                <i className="bi bi-geo display-6 d-block mb-2"></i>
                                {t('noAddress')}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewEmployeePage