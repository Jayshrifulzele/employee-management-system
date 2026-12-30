
import React from "react";
import { useCountries } from "../hooks/useCountry";
import { useStates } from "../hooks/useStates";
import { useCities } from "../hooks/useCities";

const fields = [
  {
    name: "street",
    label: "Street",
    componentType: "input",
    type: "text",
    placeholder: "House no, street name",
  },
  {
    name: "countryId",
    label: "Country",
    componentType: "select",
    placeholder: "Select country",
  },
  {
    name: "stateId",
    label: "State",
    componentType: "select",
    placeholder: "Select state",
  },
  {
    name: "cityId",
    label: "City",
    componentType: "select",
    placeholder: "Select city",
  },
  {
    name: "pincode",
    label: "Pincode",
    componentType: "input",
    type: "text",
    placeholder: "6-digit pincode",
    maxLength: 6,
    inputMode: "numeric",
  },
];

function AddressFormFields({
  formData,
  errors,
  onFieldChange,
  employeeOptions,
}) {
  const { countries } = useCountries();
  const { states } = useStates();
  const { cities } = useCities();

  const filteredStates = states.filter(
    (state) => state.countryId === formData.countryId
  );

  const filteredCities = cities.filter(
    (city) => city.stateId === formData.stateId
  );

  const getOptions = (name) => {
    if (name === "countryId") return countries;
    if (name === "stateId") return filteredStates;
    if (name === "cityId") return filteredCities;
    return [];
  };

  const handleSelectChange = (name, value) => {
    onFieldChange(name, value);

    if (name === "countryId") {
      onFieldChange("stateId", "");
      onFieldChange("cityId", "");
    }

    if (name === "stateId") {
      onFieldChange("cityId", "");
    }
  };

  return (
    <div className="card shadow-sm p-4">
      <div
        style={{
          display: "grid",
          gridTemplateRows: "repeat(5, auto)",
          gridAutoFlow: "column",
          columnGap: "2rem",
          rowGap: "1rem",
        }}
      >
        {/* Employee dropdown */}
        <div>
          <div className="d-flex align-items-center">
            <label className="fw-semibold me-2 mb-0"
              style={{ minWidth: "120px" }}>
              Employee
            </label>

            <select
              className="form-control"
              value={formData.employeeId || ""}
              onChange={(e) =>
                onFieldChange("employeeId", e.target.value)
              }
            >
              <option value="">Select employee</option>

              {employeeOptions.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

          {errors.employeeId && (
            <div className="text-danger small mt-1">
              {errors.employeeId}
            </div>
          )}
        </div>

        {/* Dynamic fields */}
        {fields.map((field) => (
          <div key={field.name}>
            <div className="d-flex align-items-center">
              <label className="fw-semibold me-2 mb-0"
                style={{ minWidth: "120px" }}>
                {field.label}
              </label>

              {field.componentType === "select" ? (
                <select
                  className="form-control"
                  value={formData[field.name] ?? ""}
                  disabled={
                    (field.name === "stateId" && !formData.countryId) ||
                    (field.name === "cityId" && !formData.stateId)
                  }
                  onChange={(e) =>
                    handleSelectChange(field.name, e.target.value)
                  }
                >
                  <option value="">{field.placeholder}</option>

                  {getOptions(field.name).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="form-control"
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name] ?? ""}
                  maxLength={field.maxLength}
                  inputMode={field.inputMode}
                  onChange={(e) =>
                    onFieldChange(field.name, e.target.value)
                  }
                />
              )}
            </div>

            {errors[field.name] && (
              <div className="text-danger small mt-1">
                {errors[field.name]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddressFormFields;
