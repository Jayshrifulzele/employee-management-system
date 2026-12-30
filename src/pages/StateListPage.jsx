import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStates } from "../hooks/useStates";
import {Pencil, Trash2 } from "lucide-react"
import DeleteComfirmDialog from "../components/DeleteComfirmDialog";

function StateListPage() {
    const navigate = useNavigate();
    const { states, loading, error, deleteStates } = useStates();

    const [successMessage, setSuccessMessage] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);


    useEffect(() => {
        const message = sessionStorage.getItem("stateSuccessMessage");

        if (message) {
            setSuccessMessage(message);
            sessionStorage.removeItem("stateSuccessMessage");
        }
    }, []);

    const handleDelete = async () => {
    try {
        await deleteStates(selectedIds);
        setSelectedIds([]);
    } catch (error) {
        console.error("Delete failed:", error);
    }
};

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center px-3 mt-4 mb-2">
                <h1 className="mb-1">States</h1>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("/state/add")}
                >
                    + Add State
                </button>
            </div>

            {successMessage && (
                <div className="alert alert-success mx-3" role="alert">
                    {successMessage}
                </div>
            )}

            {loading && (
                <div className="alert alert-info mx-3" role="status">
                    Loading states, please wait...
                </div>
            )}

            {!loading && error && (
                <div className="alert alert-danger mx-3" role="alert">
                    Failed to load states: {error}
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
                            {states.length === 0 && (
                                <tr>
                                    <td colSpan="2" className="text-center text-muted">
                                        No state found
                                    </td>
                                </tr>
                            )}

                            {states.map((state) => (
                                <tr key={state.id}>
                                    <td>{state.name}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => navigate(`/state/edit/${state.id}`)}
                                        >
                                            <Pencil size={16}/>
                                        </button>
                                       <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger ms-2"
                                            onClick={() =>  setSelectedIds([state.id])}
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
                items={states}
                selectedIds={selectedIds}
                getLabel={(state) => state.name}
                onConfirm={handleDelete}
                singular="state"
                plural="states"
            />
        </div>
    );
}

export default StateListPage;