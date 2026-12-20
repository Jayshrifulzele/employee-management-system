
import React from "react";
import { useAddress } from "../hooks/useAddress";
import { useEmployee } from "../hooks/useEmployee";
import AddressTable from "../components/AddressTable";
import{ useTranslation } from 'react-i18next'

function AddressListPage() {
    const {
        addresses,
        sortOrder,
        sortByField,
        deleteAddresses,
        loading: addressLoading,
        error: addressError
    } = useAddress();

    const {
        employees,
        loading: employeeLoading,
        error: employeeError
    } = useEmployee();
    const { t } = useTranslation()

    // Dono APIs ka loading status check karna
    const loading = addressLoading || employeeLoading;

    // Kisi bhi API mein error aaye toh use show karna
    const error = addressError || employeeError;

    return (
        <div>
            <div className="px-3 mt-4 mb-2">
                <h1 className="mb-1">{t('addressMangement')}</h1>
            </div>

            {loading && (
                <div className="alert alert-info mx-3" role="status">
                    Loading addresses and employees, please wait...
                </div>
            )}

            {!loading && error && (
                <div className="alert alert-danger mx-3" role="alert">
                    Failed to load data: {String(error)}
                </div>
            )}

            {!loading && !error && (
                <AddressTable
                    addresses={addresses}
                    employees={employees}
                    sortOrder={sortOrder}
                    sortByField={sortByField}
                    onDelete={deleteAddresses}
                />
            )}
        </div>
    );
}

export default AddressListPage;
