
export const validateLetterOnly = (val, label) => {
    if (!val || !val.trim()) return `${label} is required`;
    if (!/^[A-Za-z ]+$/.test(val.trim())) {
        return "Only alphabets are allowed";
    }
    return null;
};

export const validateStreet = (val) => {
    if (!val || !val.trim()) return "Street is required";
    if (val.trim().length < 3) return "Minimum 3 characters required";
    return null;
};

export const validatePincode = (val) => {
    if (!val || !val.trim()) return "Pincode is required";
    if (!/^\d{6}$/.test(val.trim())) return "Pincode must be 6 digits";
    return null;
};

export const validateEmployeeId = (val) => {
    if (!val) return "Please select employee";
    return null;
};

export const validateCountryId = (val) => {
    if (!val) return "Please select country";
    return null;
};

export const validateStateId = (val) => {
    if (!val) return "Please select state";
    return null;
};

export const validateCityId = (val) => {
    if (!val) return "Please select city";
    return null;
};

export const validateAddress = (formData) => ({
    employeeId: validateEmployeeId(formData.employeeId),
    street: validateStreet(formData.street),
    countryId: validateCountryId(formData.countryId),
    stateId: validateStateId(formData.stateId),
    cityId: validateCityId(formData.cityId),
    pincode: validatePincode(formData.pincode),
});
