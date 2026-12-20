export function calculateAge(dob){
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const thisYearBirthday = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    )

    if (today < birthDate ){
        age = age - 1;
    }
    return age;
}

export function formatCurrency(amount){
    return Number(amount).toLocaleString("en-In", {
        style:"currency",
        currency:"INR",
        maximumFractionDigits:0,
    });
}