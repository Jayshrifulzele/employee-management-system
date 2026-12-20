import { useEffect, useState } from "react";
import { API_URL } from "../config";
import { formatCurrency } from "../utils/formatters";

function MyProfilePage() {
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch(`${API_URL}/me`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setEmployee(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadProfile();
  }, []);

  if (error) {
    return (
      <div className="container py-5" style={{ maxWidth: "800px" }}>
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  // "Kajal Sharma" -> "KS"
  const initials = (employee.name || "?")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const details = [
    { label: "Date of birth", value: employee.dob, icon: "bi-calendar3" },
    { label: "Age", value: employee.age, icon: "bi-hourglass-split" },
    { label: "Salary", value: formatCurrency(employee.salary), icon: "bi-wallet2" },
    { label: "Country", value: employee.country, icon: "bi-globe" },
    { label: "State", value: employee.state, icon: "bi-map" },
    { label: "City", value: employee.city, icon: "bi-geo-alt" },
  ];

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4" style={{ maxWidth: "800px" }}>

        {/* Profile header */}
        <div className="card border shadow-sm rounded-3 mb-4">
          <div className="card-body p-4 d-flex flex-column flex-sm-row align-items-center text-center text-sm-start gap-3">
            <div className="rounded-circle bg-primary text-white fs-2 fw-semibold p-4 lh-1">
              {initials}
            </div>

            <div>
              <h4 className="fw-bold mb-1">{employee.name}</h4>
              <p className="text-secondary mb-2">
                <i className="bi bi-envelope me-2"></i>
                {employee.email}
              </p>
              <span className="badge bg-primary-subtle text-primary-emphasis border">
                {employee.department || "No department"}
              </span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="card border shadow-sm rounded-3 mb-4">
          <div className="card-header bg-white py-3 px-4">
            <h5 className="mb-0 fw-semibold">
              <i className="bi bi-person-vcard text-primary me-2"></i>
              My Details
            </h5>
          </div>

          <ul className="list-group list-group-flush">
            {details.map(({ label, value, icon }) => (
              <li
                key={label}
                className="list-group-item px-4 py-3 d-flex justify-content-between align-items-center"
              >
                <span className="text-secondary">
                  <i className={`bi ${icon} text-primary me-2`}></i>
                  {label}
                </span>
                <span className="fw-semibold text-end">{value || "-"}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Addresses */}
        <div className="card border shadow-sm rounded-3 overflow-hidden">
          <div className="card-header bg-white py-3 px-4 d-flex align-items-center">
            <h5 className="mb-0 fw-semibold flex-grow-1">
              <i className="bi bi-house text-primary me-2"></i>
              Address
            </h5>
            <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis">
              {employee.addresses?.length || 0}
            </span>
          </div>

          {employee.addresses?.length ? (
            <ul className="list-group list-group-flush">
              {employee.addresses.map((a) => (
                <li key={a._id} className="list-group-item px-4 py-3 d-flex gap-3">
                  <i className="bi bi-geo-alt-fill text-primary"></i>
                  <div>
                    <div className="fw-semibold">{a.street}</div>
                    <div className="text-secondary small">
                      {a.city}, {a.state}, {a.country} - {a.pincode}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="card-body text-center text-secondary py-4">
              No address added
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default MyProfilePage;