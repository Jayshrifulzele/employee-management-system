import dotenv from "dotenv";
dotenv.config();

const response = await fetch("http://localhost:5000/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  }),
});

const data = await response.json();

console.log("Status:", response.status);
console.log(response.ok ? "Login successful" : data.message);