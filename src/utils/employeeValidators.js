export const departmentOptions = {
  IT: [
    "Frontend Development",
    "Backend Development",
    "Testing",
    "Networking"
  ],

  HR: [
    "Recruitment",
    "Payroll",
    "Training"
  ],

  Finance: [
    "Accounting",
    "Taxation",
    "Auditing"
  ],

  Marketing: [
    "Digital Marketing",
    "SEO",
    "Content Marketing"
  ],

  Sales: [
    "Domestic Sales",
    "International Sales"
  ],

  Operations: [
    "Logistics",
    "Supply Chain",
    "Administration"
  ]
};



export const validateName = (val) => {
  if (!val || !val.trim()) return "Name is required";
  if (val.trim().length < 3) return "Minimum 3 characters required";
  if (!/^[A-Za-z ]+$/.test(val.trim())) return "Only alphabets are allowed";
  return null;
};

export const validateDob = (val) => {
    if(!val || !val.trim()) return "Date of birth is required";
    return null;
}

export const validateAge = (val) => {
    if(!val) return "Invalid age";
    if(val < 18 || val > 60) return "Invalid age";
    return null;
}

export const validateSalary = (val) => {
    if (!val) return "Salary is required";
    if (val <= 0) return "Salary must be greater than 0";
    return null;
}

export const validatedEmail = (val) => {
    if(!val || !val.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) return "Invalid email";
    return null;
}

export const validateDepartment = (val) => {
    if(!val || !val.trim()) return "Please select department";
    return null;
}

export const validateCountry = (val) => {
    if (!val || !val.trim()) return "Please select country";
    return null;
}

export const validateState = (val) => {
    if (!val || !val.trim()) return "Please select state";
    return null;
}

export const validateCity = (val) => {
    if(!val || !val.trim()) return "please select city";
    return null;
}

export const validateEmployee = (formData) => ({
    name: validateName(formData.name),
    dob: validateDob(formData.dob),
    age: validateAge(formData.age),
    salary: validateSalary(formData.salary),
    email: validatedEmail(formData.email),
    department: validateDepartment(formData.department),
    country: validateCountry(formData.country),
    state: validateState(formData.state),
    city: validateCity(formData.city)
});