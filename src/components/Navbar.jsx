
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { API_URL } from "../config";
// import { LayoutDashboard } from "lucide-react";

const linkClass = ({ isActive }) =>
  "nav-link px-3" + (isActive ? " active fw-semibold" : "")

function Navbar() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  const handleLogout = async () => {
  await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include"
  });

  localStorage.removeItem("token");
  navigate("/login", { replace: true });
};

  return (
    <nav className='navbar navbar-expand navbar-dark bg-dark px-4 shadow-sm'>
      <span className='navbar-brand fw-bold'>
        {t('appTitle')}
      </span>

      <div className='navbar-nav'>


      {window.location.pathname === "/profile" ? (
    <NavLink to="/profile" className={linkClass}>My Profile</NavLink>
  ) : (
    <>
      <NavLink to="/" className={linkClass}>{t('dashboard')}</NavLink>
      <NavLink to="/employees" end className={linkClass}>{t('employees')}</NavLink>
      <NavLink to="/addresses" className={linkClass}>{t('addresses')}</NavLink>
      <NavLink to="/countries" className={linkClass}>{t('countries')}</NavLink>
      <NavLink to="/state" className={linkClass}>{t('state')}</NavLink> 
      <NavLink to="/cities" className={linkClass}>{t('citie')}</NavLink>
    </>
  )}
       </div>

      <select
        className="form-select w-auto ms-auto me-3"
        value={i18n.language}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
      >
        <option value="en">English</option>
         <option value="hi">हिन्दी</option>
         <option value="mr">मराठी</option>
         <option value="es">Spanish</option>
      </select>

      <button
        className="btn btn-outline-light"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  )
}

export default Navbar