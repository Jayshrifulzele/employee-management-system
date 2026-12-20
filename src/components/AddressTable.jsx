import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import DeleteComfirmDialog from '../components/DeleteComfirmDialog'
import { useTranslation } from 'react-i18next';

const columns = [
  ["street", "Street"],
  ["country", "Country"],
  ["state", "State"],
  ["city", "City"],
  ["pincode", "Pincode"]
];

function AddressTable({ addresses, employees, sortOrder, sortByField, onDelete }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1);
  const [rowPage, setRowPage] = useState(5);

  // SEARCH
  const visibleAddresses = useMemo(() => {
    const searchText = search.toLowerCase().trim()
    if (!searchText) return addresses;
    return addresses.filter((address) =>
      columns.some(([field]) => String(address[field]).toLowerCase().includes(searchText))
    )
  }, [addresses, search])

  // PAGINATION
  const totalPage = Math.max(1, Math.ceil(visibleAddresses.length / rowPage))

  useEffect(() => {
    if (currentPage > totalPage) {
      setCurrentPage(totalPage)
    }
  }, [currentPage, totalPage])

  const startIndex = (currentPage - 1) * rowPage;
  const paginatedAddresses = visibleAddresses.slice(startIndex, startIndex + rowPage)

  const showingFrom = visibleAddresses.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + rowPage, visibleAddresses.length)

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
      prev.filter((id) => visibleAddresses.some((address) => address.id === id))
    )
  }, [visibleAddresses])

  const handleSelectAll = (e) => {
    const pageIds = paginatedAddresses.map((address) => address.id);
    if (e.target.checked) {
      setSelectedIds((prev) => [...new Set([...prev, ...pageIds])]);
    } else {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    }
  };

  const allSelected =
    paginatedAddresses.length > 0 &&
    paginatedAddresses.every((address) => selectedIds.includes(address.id))

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id])
  }

  const sortIcon = (field) => {
    if (!sortOrder[field]) return " ↕"
    return sortOrder[field] === "asc" ? " ↑" : " ↓"
  }

  const hasFilters = search !== ""

  const clearFilters = () => {
    setSearch("")
    setCurrentPage(1)
  }

  const handleConfirmDelete = () => {
    onDelete(selectedIds)
    setSelectedIds([])
  }

  // Find the employee's name using the employee ID
  const getEmployeeName = (employeeId) => {
    const employee = employees.find(
      (emp) => String(emp.id) === String(employeeId)
    )
    return employee ? employee.name : "-"
  }

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">

        {/* ACTION BUTTONS */}
        <div className="d-flex flex-wrap justify-content-end gap-2 mb-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/addresses/add")}
          >
            {t('add')}
          </button>

          <button
            type="button"
            className="btn btn-outline-warning"
            disabled={selectedIds.length !== 1}
            onClick={() => navigate(`/addresses/edit/${selectedIds[0]}`)}
          >
            {t('edit')}
          </button>

          <button
            type="button"
            className="btn btn-outline-info"
            disabled={selectedIds.length !== 1}
            onClick={() => navigate(`/addresses/view/${selectedIds[0]}`)}
          >
            {t('view')}
          </button>

          <button
            type="button"
            className="btn btn-outline-danger"
            disabled={selectedIds.length === 0}
            data-bs-toggle="modal"
            data-bs-target="#deleteConfirmModal"
          >
            {t('delete')}
          </button>
        </div>

        {/* MAIN CARD */}
        <div className="card border border-secondary-subtle rounded-4 overflow-hidden">

          {/* TOOLBAR */}
          <div className="card-body bg-white border-bottom">
            <div className="row g-3 align-items-end">

              <div className="col-12 col-md-5 col-lg-4">
                <label className="form-label small fw-semibold text-secondary text-uppercase mb-1">
                  {t('search', 'Search')}
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder={t('searchAddress')}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setCurrentPage(1)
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

              {/* COUNTERS */}
              <div className="col-12 col-lg ms-lg-auto d-flex flex-wrap justify-content-lg-end align-items-center gap-4">
                <span className="small text-secondary">
                  <strong className="text-dark">{addresses.length}</strong> {t('totalAddress')}
                </span>

                <span className="small text-secondary">
                  <strong className="text-dark">{selectedIds.length}</strong> {t('selectedAddress')}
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
                  <th className="py-3">id</th>
                  <th className="py-3 text-nowrap">{t('employees')}</th>
                  {columns.map(([field, label]) => (
                    <th
                      key={field}
                      onClick={() => sortByField(field)}
                      className="py-3 text-nowrap user-select-none"
                      style={{ cursor: "pointer" }}
                    >
                      {t(field, label)}
                      <span className="text-muted opacity-75">{sortIcon(field)}</span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="small">
                {paginatedAddresses.length > 0 ? (
                  paginatedAddresses.map((address, index) => (
                    <tr
                      key={address.id}
                      className={selectedIds.includes(address.id) ? "table-primary" : ""}
                    >
                      <td className="py-3">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedIds.includes(address.id)}
                          onChange={() => handleSelect(address.id)}
                        />
                      </td>
                      <td className="py-3 text-secondary">{startIndex + index + 1}</td>
                      <td className="py-3 text-nowrap fw-semibold">{getEmployeeName(address.employeeId)}</td>
                      {columns.map(([field]) => (
                        <td key={field} className="py-3">{address[field]}</td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length + 3} className="text-center text-muted py-5">
                      <div className="fw-semibold mb-1">{t('noAddressFound')}</div>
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
                      setRowPage(Number(e.target.value))
                      setCurrentPage(1)
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                  </select>
                </div>

                <span className="text-secondary small d-none d-md-inline">
                  {showingFrom}–{showingTo} {t('of')} {visibleAddresses.length}
                </span>
              </div>

              <nav aria-label="Address pagination">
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

        <DeleteComfirmDialog
          items={addresses}
          getLabel={(address) => `${address.street}, ${address.city}`}
          singular="address"
          plural="addresses"
          selectedIds={selectedIds}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  )
}

export default AddressTable