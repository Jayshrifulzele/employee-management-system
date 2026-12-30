import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAddress } from "../hooks/useAddress";
import { useEmployee } from "../hooks/useEmployee";
import { validateAddress } from "../utils/addressValidators";
import AddressFormFields from "../components/AddressFormFields";
import { useTranslation } from "react-i18next";

const emptyForm = {
  employeeId: "",
  street: "",
  cities: "",
  state: "",
  city: "",
  pincode: "",
};

function EditAddressPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { getAddressById, editAddress } = useAddress();
  const { employees } = useEmployee();

  const [existingAddress, setExistingAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Page khulte hi address lao: GET /api/addresses/:id
  useEffect(() => {
    getAddressById(id)
      .then((address) => {
        setExistingAddress(address);
        setFormData({
          ...emptyForm,
          ...address,
          employeeId: String(address.employeeId ?? ""),
        });
      })
      .catch(() => setExistingAddress(null))
      .finally(() => setLoading(false));
  }, [id, getAddressById]);

  const handleFieldChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateAddress(formData);
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(
      (message) => message !== null
    );

    if (hasErrors) return;

    try {
      await editAddress({
        ...existingAddress,
        ...formData,
      });

      navigate("/addresses");
    } catch (error) {
      console.error("Address update failed:", error);
      alert(error.message || "Address update failed.");
    }
  };

  if (loading) {
    return (
      <div className="bg-light min-vh-100">
        <div className="container py-4" style={{ maxWidth: "800px" }}>
          <div className="card border border-secondary-subtle rounded-4 overflow-hidden">
            <div className="card-body text-center text-muted py-5">
              <div className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></div>
              Loading address...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!existingAddress) {
    return (
      <div className="bg-light min-vh-100">
        <div className="container py-4" style={{ maxWidth: "800px" }}>
          <div className="card border border-secondary-subtle rounded-4 overflow-hidden">
            <div className="card-body text-center py-5">
              <p className="fw-semibold text-muted mb-3">Address not found.</p>

              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={() => navigate("/addresses")}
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
          onClick={() => navigate("/addresses")}
        >
          ← {t('back')}
        </button>

        {/* FORM CARD */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="card border border-secondary-subtle rounded-4 overflow-hidden">

            {/* HEADER */}
            <div className="card-header bg-white py-3 px-4">
              <h5 className="mb-0 fw-semibold">{t('editAddress')}</h5>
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

              <button type="submit" className="btn btn-primary px-4">
                {t('update')}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditAddressPage;