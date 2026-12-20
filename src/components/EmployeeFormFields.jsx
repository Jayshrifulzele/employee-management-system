import React from 'react'
import { departmentOptions } from '../utils/employeeValidators'
import { useTranslation  } from 'react-i18next'
import { locationData, getStates, getCities } from "../utils/locationData";

function EmployeeFormFields({formData, onFieldChange, errors}) {
    const { t } = useTranslation();

    const countries = Object.keys(locationData);
    const states = getStates(formData.country);
    const cities = getCities(formData.country, formData.state);

    const fields = [
        {name:"name", label:"name", type:"text", placeholder:"enterName"},
        {name:"dob", label:"dob", type:"date"},
        {name:"age", label:"age", type:"number", placeholder:"autoFromDob", readOnly:true},
        {name:"salary", label:"salary", type:"number", placeholder:"enterMonthlySalary"},
        {name:"email", label:"email", type:"email", placeholder:"name@gmail.com"},
        {name:"country", label:"country", componentType:"select", placeholder:"Select country"},
        {name:"state", label:"state", componentType:"select", placeholder:"Select state"},
        {name:"city", label:"city", componentType:"select", placeholder:"Select city"},
    ];

    // Select box options: country/state/city 
    const getOptions = (name) => {
        if (name === "country") return countries;
        if (name === "state") return states;
        if (name === "city") return cities;
        return [];
    };

   
    const handleSelectChange = (name, value) => {
        onFieldChange(name, value);

        if (name === "country") {
            onFieldChange("state", "");
            onFieldChange("city", "");
        }
        if (name === "state") {
            onFieldChange("city", "");
        }
    };

    return (
        <div className='card shadow-sm p-4'>
            <div
            style={{
                display: "grid",
                gridTemplateRows:"repeat(5,auto)",
                gridAutoFlow:"column",
                columnGap:"2rem",
                rowGap:"1rem"
            }}>

                {fields.map((field)=>(
                    <div key={field.name}>
                        <div className='d-flex align-items-center'>
                            <label
                            className='fw-semibold me-2 mb-0'
                            style={{minWidth:"120px"}}>
                                {t(field.label)}</label>

                            {field.componentType === "select" ? (
                            <select
                                className="form-control"
                                value={formData[field.name] ?? ""}
                                disabled={
                                    (field.name === "state" && !formData.country) ||
                                    (field.name === "city" && !formData.state)
                                }
                                onChange={(e) => handleSelectChange(field.name, e.target.value)}
                            >
                                <option value="">{field.placeholder}</option>

                                {getOptions(field.name).map((opt) => (
                                    <option key={opt} value={opt}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                            ) : (
                            <input
                                type={field.type}
                                className="form-control"
                                placeholder={field.placeholder === "name@gmail.com" ? field.placeholder : field.placeholder ? t(field.placeholder) : ""}
                                readOnly={field.readOnly}
                                value={formData[field.name] ?? ""}
                                onChange={(e) => onFieldChange(field.name, e.target.value)}
                            />
                            )}

                        </div>
                        {errors[field.name] && (
                            <div className="text-danger small mt-1">{errors[field.name]}</div>
                        )}
                    </div>
                ))}

                <div>
                    <label className="fw-semibold me-2">
                        Department
                    </label>

                    <select
                        className="form-control"
                        value={formData.department ?? ""}
                        onChange={(e) => {
                            onFieldChange("department", e.target.value);
                            onFieldChange("subDepartment", "");
                        }}
                    >
                        <option value="">Select Department</option>

                        {Object.keys(departmentOptions).map((department) => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="fw-semibold me-2">
                        Sub-department
                    </label>

                    <select
                        className="form-control"
                        value={formData.subDepartment ?? ""}
                        disabled={!formData.department}
                        onChange={(e) =>
                            onFieldChange("subDepartment", e.target.value)
                        }
                    >
                        <option value="">Select Sub-department</option>

                        {(departmentOptions[formData.department] || []).map((sub) => (
                            <option key={sub} value={sub}>
                                {sub}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
}

export default EmployeeFormFields