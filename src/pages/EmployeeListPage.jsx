
import React, { useEffect, useState } from "react";
import { useEmployee } from "../hooks/useEmployee";
import EmployeeTable from "../components/EmployeeTable";
import { useTranslation } from "react-i18next";


function EmployeeListPage() {
  const {
    employees,
    totalSalary,
    sortOrder,
    sortByField,
    deleteEmployees,
    loading,
    error,
  } = useEmployee();

  const [successMessage, setSuccessMessage] = useState("");
  const{ t } = useTranslation();

  useEffect(() => {
    const message = sessionStorage.getItem("employeeSuccessMessage");

    if (message) {
      setSuccessMessage(message);
      sessionStorage.removeItem("employeeSuccessMessage");
    }
  }, []);

  return (
    <div>
      <div className="px-3 mt-4 mb-2">
        <h1 className="mb-1">{t('appTitle')}</h1>
      </div>

      {successMessage && (
        <div className="alert alert-success mx-3" role="alert">
          {successMessage}
        </div>
      )}

      {loading && (
        <div className="alert alert-info mx-3" role="status">
          Loading employees, please wait...
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger mx-3" role="alert">
          Failed to load employees: {error}
        </div>
      )}

      {!loading && !error && (
        <EmployeeTable
          employees={employees}
          totalSalary={totalSalary}
          sortOrder={sortOrder}
          sortByField={sortByField}
          onDelete={deleteEmployees}
        />
      )}
    </div>
  );
}

export default EmployeeListPage;
