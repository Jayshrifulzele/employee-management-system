import { useCrudList } from "./useCrudList";

export function useCities(){
  const {
    items: cities,
    loading,
    error,
    message,
    clearMessage,
    addItem: addCities,
    editItem: editCities,
    deleteItems: deleteCity,
    getItemById: getCitiesById,
  } = useCrudList("cities");

  return {
        cities,
        loading,
        error,
        message,
        clearMessage,
        addCities,
        editCities,
        deleteCity,
        getCitiesById,
    };
};