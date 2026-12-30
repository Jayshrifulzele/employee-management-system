import React from 'react'
import { departmentOptions } from '../utils/employeeValidators'
import { useTranslation  } from 'react-i18next'
// import { locationData, getStates, getCities } from "../utils/locationData";
import { useCountries } from '../hooks/useCountry';
import { useStates } from '../hooks/useStates';
import { useCities} from '../hooks/useCities';

function EmployeeFormFields({formData, onFieldChange, errors}) {
    const { t } = useTranslation();
    const {countries} = useCountries();
    const {states} = useStates();
    const {cities} = useCities();

    // const countries = Object.keys(locationData);
    // const states = getStates(formData.cities);
    // const cities = getCities(formData.cities, formData.state);

const filteredStates = states.filter(
    (state) => state.countryId === formData.countryId
);

const filteredCities = cities.filter(
    (city)=> city.stateId === formData.stateId
);
   

    const fields = [
        {name:"name", label:"name", type:"text", placeholder:"enterName"},
        {name:"dob", label:"dob", type:"date"},
        {name:"age", label:"age", type:"number", placeholder:"autoFromDob", readOnly:true},
        {name:"salary", label:"salary", type:"number", placeholder:"enterMonthlySalary"},
        {name:"email", label:"email", type:"email", placeholder:"name@gmail.com"},
        {name:"countryId", label:"country", componentType:"select", placeholder:"Select country"},
        {name:"stateId", label:"state", componentType:"select", placeholder:"Select state"},
        {name:"cityId", label:"city", componentType:"select", placeholder:"Select city"},
    ];

    // Select box options: cities/state/city 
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
                                    (field.name === "stateId" && !formData.countryId) ||
                                    (field.name === "cityId" && !formData.stateId)
                                }
                                onChange={(e) => handleSelectChange(field.name, e.target.value)}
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