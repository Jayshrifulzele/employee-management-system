
import React from "react";
import { locationData, getStates, getCities,} from "../utils/locationData";

const fields = [
  {
    name: "street",
    label: "Street",
    componentType: "input",
    type: "text",
    placeholder: "House no, street name",
  },
  {
    name: "country",
    label: "Country",
    componentType: "select",
    placeholder: "Select country",
    options: Object.keys(locationData),
  },
  {
    name: "state",
    label: "State",
    componentType: "select",
    placeholder: "Select state",
  },
  {
    name: "city",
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

function AddressFormFields({ formData, errors, onFieldChange, employeeOptions,}) {
  // Generate dropdown options from the current selection
  const stateOptions = getStates(formData.country);
    console.log("stateOptions",stateOptions)

  const cityOptions = getCities(
    formData.country,
    formData.state
  );

  console.log("cityOptions",cityOptions)

  // Render the appropriate control for each field
  const renderFieldControl = (field) => {
    if (field.componentType === "select") {
      let options = field.options || [];

      if (field.name === "state") {
        options = stateOptions;
      }

      if (field.name === "city") {
        options = cityOptions;
      }

      return (
        <select
          className="form-control"
          value={formData[field.name] || ""}
          onChange={(e) => {
            const value = e.target.value;

            onFieldChange(field.name, value);

            // Reset dependent fields when a parent changes
            if (field.name === "country") {
              onFieldChange("state", "");
              onFieldChange("city", "");
            }

            if (field.name === "state") {
              onFieldChange("city", "");
            }
          }}
          disabled={
            (field.name === "state" && !formData.country) ||
            (field.name === "city" && !formData.state)
          }
        >
          <option value="">{field.placeholder}</option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        type={field.type}
        className="form-control"
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        inputMode={field.inputMode}
        value={formData[field.name] || ""}
        onChange={(e) =>
          onFieldChange(field.name, e.target.value)
        }
      />
    );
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
            <label
              className="fw-semibold me-2 mb-0"
              style={{ minWidth: "120px" }}
            >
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

        {/* Render all configured fields */}
        {fields.map((field) => (
          <div key={field.name}>
            <div className="d-flex align-items-center">
              <label
                className="fw-semibold me-2 mb-0"
                style={{ minWidth: "120px" }}
              >
                {field.label}
              </label>

              {renderFieldControl(field)}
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
