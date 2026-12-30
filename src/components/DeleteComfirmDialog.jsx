import React from 'react'
import { useTranslation } from 'react-i18next'

function DeleteComfirmDialog({ items, selectedIds, getLabel, onConfirm, singular = 'item', plural = 'item' }) {
    const { t } = useTranslation()

    const selectedItems = items.filter((item) => selectedIds.includes(item.id))

    return (
        <div
            className="modal fade"
            id="deleteConfirmModal"
            tabIndex="-1"
            aria-labelledby="deleteConfirmModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 rounded-4 overflow-hidden">

                    {/* HEADER */}
                    <div className="modal-header bg-white py-3 px-4">
                        <h5 className="modal-title fw-semibold" id="deleteConfirmModalLabel">
                            {t('confirmDelete')}
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        ></button>
                    </div>

                    {/* BODY */}
                    <div className="modal-body px-4 py-4">
                       <p className="text-secondary mb-3">
                            {selectedIds.length > 1
                                ? `Are you sure you want to delete these ${plural}?`
                                : `Are you sure you want to delete this ${singular}?`}
                        </p>
                        <ul
                            className="list-group"
                            style={{ maxHeight: "200px", overflowY: "auto" }}
                        >
                            {selectedItems.map((item) => (
                                <li key={item.id} className="list-group-item fw-semibold">
                                    {getLabel(item)}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* FOOTER */}
                    <div className="modal-footer bg-white py-3 px-4">
                        <button
                            type="button"
                            className="btn btn-outline-secondary px-4"
                            data-bs-dismiss="modal"
                        >
                            {t('cancel')}
                        </button>

                        <button
                            type="button"
                            className="btn btn-danger px-4"
                            data-bs-dismiss="modal"
                            onClick={onConfirm}
                        >
                            {t('delete')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeleteComfirmDialog