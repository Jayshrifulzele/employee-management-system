import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCountries } from "../hooks/useCountry";
import { Pencil, Trash2 } from "lucide-react";
import DeleteComfirmDialog from "../components/DeleteComfirmDialog";

function citiesListPage() {
    const navigate = useNavigate();
    const { countries, loading, error, deleteCountry } = useCountries();

    const [successMessage, setSuccessMessage] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);

    useEffect(() => {
        const message = sessionStorage.getItem("CountrySuccessMessage");

        if (message) {
            setSuccessMessage(message);
            sessionStorage.removeItem("countrySuccessMessage");
        }
    }, []);

    const handleDelete = async () => {
    try {
        await deleteCountry(selectedIds);
        setSelectedIds([]);
    } catch (error) {
        console.error("Delete failed:", error);
    }
};

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center px-3 mt-4 mb-2">
                <h1 className="mb-1">Countries</h1>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("/countries/add")}
                >
                    + Add cities
                </button>
            </div>

            {successMessage && (
                <div className="alert alert-success mx-3" role="alert">
                    {successMessage}
                </div>
            )}

            {loading && (
                <div className="alert alert-info mx-3" role="status">
                    Loading countries, please wait...
                </div>
            )}

            {!loading && error && (
                <div className="alert alert-danger mx-3" role="alert">
                    Failed to load countries: {error}
                </div>
            )}

            {!loading && !error && (
                <div className="px-3">
                    <table className="table table-bordered table-hover bg-white">
                        <thead className="table-light">
                            <tr>
                                <th>Name</th>
                                <th style={{ width: "120px" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>

                            {countries.length === 0 && (
                                <tr>
                                    <td colSpan="2" className="text-center text-muted">
                                        No countries found
                                    </td>
                                </tr>
                            )}

                            {countries.map((country) => (
                            <tr key={country.id}>
                                <td>{country.name}</td>

                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={() => navigate(`/countries/edit/${country.id}`)}
                                    >
                                         <Pencil size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-danger ms-2"
                                        onClick={() => setSelectedIds([country.id])}
                                        data-bs-toggle="modal"
                                        data-bs-target="#deleteConfirmModal"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                            
                        </tbody>
                    </table>
                </div>
            )}

            <DeleteComfirmDialog
                items={countries}
                selectedIds={selectedIds}
                getLabel={(country) => country.name}
                onConfirm={handleDelete}
                singular="country"
                plural="countries"
            />
        </div>
    );
}

export default citiesListPage;