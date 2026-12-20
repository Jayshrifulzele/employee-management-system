import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from "../utils/formatters"
import DeleteComfirmDialog from './DeleteComfirmDialog'
import { useTranslation } from 'react-i18next'

function EmployeeTable({ employees, sortOrder, sortByField, onDelete }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [selectedIds, setSelectedIds] = useState([])
  const [search, setSearch] = useState("")
  const [salary, setSalary] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [rowPage, setRowPage] = useState(5)
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  // SEARCH
  const filteredEmployees = useMemo(() => {
    const searchText = search.toLowerCase().trim()
    if (!searchText) return employees;
    return employees.filter((employee) =>
      Object.values(employee).some((value) =>
        String(value).toLowerCase().includes(searchText)
      ))
  }, [employees, search])

  // SALARY FILTER
  const visibleEmployees = useMemo(() => {
    if (!salary) return filteredEmployees;
    return filteredEmployees.filter(
      (employee) => Number(employee.salary) >= Number(salary)
    )
  }, [filteredEmployees, salary])

  // PAGINATION
  const totalPage = Math.max(1, Math.ceil(visibleEmployees.length / rowPage))

  useEffect(() => {
    if (currentPage > totalPage) setCurrentPage(totalPage)
  }, [currentPage, totalPage])

  const startIndex = (currentPage - 1) * rowPage;
  const paginatedEmployees = visibleEmployees.slice(startIndex, startIndex + rowPage)

  const showingFrom = visibleEmployees.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + rowPage, visibleEmployees.length)

  // Page number window (max 5 buttons)
  const pageNumbers = useMemo(() => {
    const windowSize = 5
    let start = Math.max(1, currentPage - Math.floor(windowSize / 2))
    let end = Math.min(totalPage, start + windowSize - 1)
    start = Math.max(1, end - windowSize + 1)
    const pages = []
    for (let p = start; p <= end; p++) pages.push(p)
    return pages
  }, [currentPage, totalPage])

  // Remove selection for items that have gone off-screen
  useEffect(() => {
    setSelectedIds((prev) =>
      prev.filter((id) => visibleEmployees.some((emp) => emp.id === id)))
  }, [visibleEmployees])

  const handleSelectAll = (e) => {
    const pageIds = paginatedEmployees.map((emp) => emp.id);
    if (e.target.checked) {
      setSelectedIds((prev) => [...new Set([...prev, ...pageIds])]);
    } else {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    }
  };

  const allSelected =
    paginatedEmployees.length > 0 &&
    paginatedEmployees.every((emp) => selectedIds.includes(emp.id));

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const sortIcon = (field) => {
    if (!sortOrder[field]) return " ↕";
    return sortOrder[field] === "asc" ? " ↑" : " ↓"
  };

  const hasFilters = search !== "" || salary !== ""

  const clearFilters = () => {
    setSearch("")
    setSalary("")
    setCurrentPage(1)
  }

  const handleConfirmDelete = async () => {
    if (selectedIds.length === 0) return;

    setDeleteError("");

    try {
      setDeleting(true);

      await onDelete(selectedIds);

      sessionStorage.setItem(
        "employeeSuccessMessage",
        selectedIds.length === 1
          ? "Employee deleted successfully!"
          : "Employees deleted successfully!"
      );

      setSelectedIds([]);
      window.location.reload();
    } catch (err) {
      setDeleteError(
        err.message || "Failed to delete employee(s). Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  const thSortable = (field, label, extraClass = "") => (
    <th
      key={field}
      onClick={() => sortByField(field)}
      className={`text-nowrap user-select-none py-3 ${extraClass}`}
      style={{ cursor: "pointer" }}
    >
      {label}
      <span className="text-muted opacity-75">{sortIcon(field)}</span>
    </th>
  );

  return (
    <div className="bg-light min-vh-100">
    <div className="container py-4">

      {/* PAGE HEADER */}
      <div className="d-flex flex-wrap justify-content-end gap-2 mb-3">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate("/add")}
        >
          {t('add')}
        </button>

        <button
          type="button"
          className="btn btn-outline-warning"
          disabled={selectedIds.length !== 1}
          onClick={() => navigate(`/edit/${selectedIds[0]}`)}
        >
          {t('edit')}
        </button>

        <button
          type="button"
          className="btn btn-outline-info"
          disabled={selectedIds.length !== 1}
          onClick={() => navigate(`/view/${selectedIds[0]}`)}
        >
          {t('view')}
        </button>

        <button
          type="button"
          className="btn btn-outline-danger"
          disabled={selectedIds.length === 0 || deleting}
          data-bs-toggle="modal"
          data-bs-target="#deleteConfirmModal"
        >
          {deleting ? t('deleting') : t('delete')}
        </button>
      </div>

      {/* MAIN CARD */}
      <div className="card border border-secondary-subtle rounded-4 overflow-hidden">

        {/* TOOLBAR */}
        <div className="card-body bg-white border-bottom">
          <div className="row g-3 align-items-end">

            <div className="col-12 col-md-4 col-lg-3">
              <label className="form-label small fw-semibold text-secondary text-uppercase mb-1">
                {t('search', 'Search')}
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={t('searchEmployee')}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="col-12 col-md-4 col-lg-3">
              <label className="form-label small fw-semibold text-secondary text-uppercase mb-1">
                {t('minSalary', 'Minimum salary')}
              </label>
              <input
                type="number"
                className="form-control"
                placeholder={t('salaryAbove')}
                value={salary}
                onChange={(e) => {
                  setSalary(e.target.value)
                  setCurrentPage(1);
                }}
              />
            </div>

            {hasFilters && (
              <div className="col-auto">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none text-secondary px-0"
                  onClick={clearFilters}
                >
                  {t('clearFilters', 'Clear filters')}
                </button>
              </div>
            )}

            {/* ROW ACTIONS */}
            <div className="col-12 col-lg ms-lg-auto d-flex flex-wrap justify-content-lg-end align-items-center gap-3">
              <span className="small text-secondary">
                <strong className="text-dark">{selectedIds.length}</strong> {t('selectedEmployee')}
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-decoration-none py-0"
                    onClick={() => setSelectedIds([])}
                  >
                    {t('clearSelection', 'Clear')}
                  </button>
                )}
              </span>

            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive" style={{ maxHeight: "420px", overflow: "auto" }}>
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light sticky-top">
              <tr className="small text-secondary text-uppercase">
                <th className="py-3" style={{ width: 40 }}>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={allSelected}
                    onChange={handleSelectAll}
                  />
                </th>

                {thSortable("name", t('name'))}

                <th className="text-nowrap py-3">{t('dob')}</th>

                {thSortable("age", t('age'))}
                {thSortable("salary", t('salary'), "text-end")}
                {thSortable("email", t('email'))}
                {thSortable("department", t('department'))}
                {thSortable("country", t('country'))}
                {thSortable("state", t('state'))}
                {thSortable("city", t('city'))}
              </tr>
            </thead>

            <tbody className="small">
              {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className={selectedIds.includes(employee.id) ? "table-primary" : ""}
                  >
                    <td className="py-3">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={selectedIds.includes(employee.id)}
                        onChange={() => handleSelect(employee.id)}
                      />
                    </td>

                    <td className="py-3 text-nowrap fw-semibold">{employee.name}</td>
                    <td className="py-3 text-nowrap text-secondary">{employee.dob}</td>
                    <td className="py-3">{employee.age}</td>
                    <td className="py-3 text-nowrap text-end fw-semibold">{formatCurrency(employee.salary)}</td>
                    <td className="py-3 text-secondary">{employee.email}</td>
                    <td className="py-3">{employee.department}</td>
                    <td className="py-3">{employee.country}</td>
                    <td className="py-3">{employee.state}</td>
                    <td className="py-3">{employee.city}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="text-center text-muted py-5">
                    <div className="fw-semibold mb-1">{t('noEmployeesFound')}</div>
                    {hasFilters && (
                      <button
                        type="button"
                        className="btn btn-link btn-sm text-decoration-none"
                        onClick={clearFilters}
                      >
                        {t('clearFilters', 'Clear filters')}
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="card-footer bg-white py-3">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

            <div className="d-flex align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <span className="text-secondary small">{t('rowsPerPage')}:</span>
                <select
                  className="form-select form-select-sm w-auto"
                  value={rowPage}
                  onChange={(e) => {
                    setRowPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                </select>
              </div>

              <span className="text-secondary small d-none d-md-inline">
                {showingFrom}–{showingTo} {t('of')} {visibleEmployees.length}
              </span>
            </div>

            <nav aria-label="Employee pagination">
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    {t('previous')}
                  </button>
                </li>

                {pageNumbers.map((page) => (
                  <li key={page} className={`page-item ${page === currentPage ? "active" : ""}`}>
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPage ? "disabled" : ""}`}>
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    {t('next')}
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* DELETE ERROR */}
      {deleteError && (
        <div className="alert alert-danger alert-dismissible mt-3" role="alert">
          {deleteError}
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => setDeleteError("")}
          ></button>
        </div>
      )}

      <DeleteComfirmDialog
        items={employees}
        getLabel={(item) => item.name}
        sigular="employee"
        plural="employees"
        selectedIds={selectedIds}
        onConfirm={handleConfirmDelete}
      />
    </div>
    </div>
  )
}

export default EmployeeTable