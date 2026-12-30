import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCities } from "../hooks/useCities";
import {Pencil, Trash2 } from "lucide-react" 
import DeleteComfirmDialog from "../components/DeleteComfirmDialog";

function CitiesListPage() {
    const navigate = useNavigate();
    const { cities, loading, error, deleteCity } = useCities();

    const [successMessage, setSuccessMessage] = useState("");
     const [selectedIds, setSelectedIds] = useState([]);

    useEffect(() => {
        const message = sessionStorage.getItem("citiesSuccessMessage");

        if (message) {
            setSuccessMessage(message);
            sessionStorage.removeItem("citiesSuccessMessage");
        }
    }, []);

    const handleDelete = async () => {
    try {
        await deleteCity(selectedIds);
        setSelectedIds([]);
    } catch (error) {
        console.error("Delete failed:", error);
    }
};

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center px-3 mt-4 mb-2">
                <h1 className="mb-1">City</h1>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("/cities/add")}
                >
                    + Add City
                </button>
            </div>

            {successMessage && (
                <div className="alert alert-success mx-3" role="alert">
                    {successMessage}
                </div>
            )}

            {loading && (
                <div className="alert alert-info mx-3" role="status">
                    Loading cities, please wait...
                </div>
            )}

            {!loading && error && (
                <div className="alert alert-danger mx-3" role="alert">
                    Failed to load cities: {error}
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
                            {cities.length === 0 && (
                                <tr>
                                    <td colSpan="2" className="text-center text-muted">
                                        No cities found
                                    </td>
                                </tr>
                            )}

                            {cities.map((city) => (
                                <tr key={city.id}>
                                    <td>{city.name}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => navigate(`/cities/edit/${city.id}`)}
                                        >
                                            <Pencil size={16}/>
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger ms-2"
                                            onClick={() => setSelectedIds([city.id])}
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
                items={cities}
                selectedIds={selectedIds}
                getLabel={(city) => city.name}
                onConfirm={handleDelete}
                singular="city"
                plural="cities"
            />
        </div>
    );
}

export default CitiesListPage;