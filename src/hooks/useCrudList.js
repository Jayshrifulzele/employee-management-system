import { useCallback, useEffect, useState } from "react";

import { API_URL as API_BASE_URL } from "../config";

// Get JWT token from localStorage
function getAuthHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };
}

function normalizeItem(item) {
  return {
    ...item,
    id: item._id,
  };
}

async function checkResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export function useCrudList(storageKey, numericFields = []) {
  const API_URL = `${API_BASE_URL}/${storageKey}`;

  const [items, setItems] = useState([]);
  const [sortOrder, setSortOrder] = useState({});
  const [loading, setLoading] = useState(true);          //Tracks whether data is loading
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const clearMessage = () => setMessage(null);

  // Fetch items
  useEffect(() => {
    async function fetchItems() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(API_URL, {
          headers: getAuthHeaders(),
        });

        const data = await checkResponse(response);
        setItems(data.map(normalizeItem));

      } catch (err) {
        setError(err.message);
        console.error("Fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchItems();   // Clears any previous error.
  }, [API_URL]);

  // Add item
  const addItem = async (formData) => {
    clearMessage();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(formData),
      });

      const data = await checkResponse(response);
      const newItem = normalizeItem(data);

      setItems((previousItems) => [...previousItems, newItem]);

      setMessage({
        type: "success",
        text: "Record added successfully!",
      });

      return newItem;

    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Failed to add record.",
      });

      throw err;
    }
  };

  // Edit item
  const editItem = async (updatedItem) => {
    clearMessage();

    try {
      const { id, _id, ...formData } = updatedItem;   //object destructuring and the rest operator.

      const response = await fetch(`${API_URL}/${id}`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(formData),
      });

      const data = await checkResponse(response);
      const savedItem = normalizeItem(data);

      setItems((previousItems) =>
        previousItems.map((item) =>
          String(item.id) === String(savedItem.id)
            ? savedItem
            : item
        )
      );

      setMessage({
        type: "success",
        text: "Record updated successfully!",
      });

      return savedItem;
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Failed to update record.",
      });

      throw err;
    }
  };

  // Delete items
  const deleteItems = async (selectedIds) => {
    clearMessage();

    try {
      const responses = await Promise.all(
        selectedIds.map((id) =>
          fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
          })
        )
      );

      for (const response of responses) {
        await checkResponse(response);
      }

      setItems((previousItems) =>
        previousItems.filter(
          (item) =>
            !selectedIds.some(
              (id) => String(id) === String(item.id)
            )
        )
      );

      setMessage({
        type: "success",
        text: "Record(s) deleted successfully!",
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Failed to delete record(s).",
      });

      throw err;
    }
  };

  // Ek item seedha server se lana: GET /api/<storageKey>/:id
  const getItemById = useCallback(async (id) => {  
    const response = await fetch(`${API_URL}/${id}`, {   //GET /api/employees/:id
      headers: getAuthHeaders(),
    });

    const data = await checkResponse(response);
    return normalizeItem(data);
  }, [API_URL]);

  // Sort items
  const sortByField = (field) => {
    const currentOrder = sortOrder[field] || "asc";

    const sorted = [...items].sort((a, b) => {
      let valueA = a[field];
      let valueB = b[field];

      if (numericFields.includes(field)) {
        valueA = Number(valueA);
        valueB = Number(valueB);
      } else {
        valueA = String(valueA ?? "").toLowerCase();
        valueB = String(valueB ?? "").toLowerCase();
      }

      if (valueA < valueB) {
        return currentOrder === "asc" ? -1 : 1;
      }

      if (valueA > valueB) {
        return currentOrder === "asc" ? 1 : -1;
      }

      return 0;
    });

    setItems(sorted);

    setSortOrder((previousOrder) => ({
      ...previousOrder,
      [field]: currentOrder === "asc" ? "desc" : "asc",
    }));
  };

  return {
    items,
    sortOrder,
    loading,
    error,
    message,
    clearMessage,
    addItem,
    editItem,
    deleteItems,
    getItemById,
    sortByField,
  };  // object destructuring.
}