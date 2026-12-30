export const validateCountryName = (val) =>{
  if (!val || !val.trim()) return "cities name is required";
    if (val.trim().length < 2) return "Minimum 2 characters required";
    if (!/^[A-Za-z ]+$/.test(val.trim())) return "Only alphabets are allowed";
    return null;
};

export const validateStateName = (val) =>{
  if (!val || !val.trim()) return "State name is required";
    if (val.trim().length < 2) return "Minimum 2 characters required";
    if (!/^[A-Za-z ]+$/.test(val.trim())) return "Only alphabets are allowed";
    return null;
};

export const validateCitiesName = (val)=>{
  if (!val || !val.trim()) return "Cities name is required";
    if (val.trim().length < 2) return "Minimum 2 characters required";
    if (!/^[A-Za-z ]+$/.test(val.trim())) return "Only alphabets are allowed";
    return null;
}




export const validateCountryForm = (formData) => ({
   name: validateCountryName(formData.name)
});
export const validateStateForm = (formData) => ({
    state: validateStateName(formData.state)
});
export const validateCitiesForm = (formData) => ({
    state: validateCitiesName(formData.state)
});