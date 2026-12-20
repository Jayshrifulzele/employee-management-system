export const validateLetterOnly = (val, label) => {
    if(!val || !val.trim()) return `${label} is required`;
    if(!/^[A-Za-z]+$/.test(val.trim())) return "only alphabets are allowed";
    return null;
}

export const validateAddressCity = (val) => validateLetterOnly(val, "City");
export const validateState = (val) => validateLetterOnly(val, "State");
export const validateCountry = (val) => validateLetterOnly(val, "Country");

export const validateStreet = (val) => {
    if(!val || !val.trim()) return "Street is required";
    if(val.trim().length < 3) return "minimun 3 characters required";
    return null;
}

export const validatePincode = (val) => {
    if(!val || !val.trim()) return "Pincode is required";
    if(!/^\d{6}$/.test(val.trim())) return "Pincode must be 6 digits";
    return null;
}

export const validateEmployeeId = (val) => {
    if(!val) return "Please select employee"
    return null;
}

export const validateAddress = (formData)=>({
    employeeId: validateEmployeeId(formData.employeeId),
    street: validateStreet(formData.street),
    country: validateCountry(formData.country),
    city: validateAddressCity(formData.city),
    state: validateState(formData.state),
    city: validateAddressCity(formData.city),
    pincode: validatePincode(formData.pincode),

})