import { useCrudList } from "./useCrudList";

export function useCountries(){
  const {
    items:countries,
    loading,
    error,
    message,
    clearMessage,
    addItem: addCountry,
    editItem: editCountry,
    deleteItems: deleteCountry,
    getItemById: getCountryById,
  } = useCrudList("countries");

  return {
        countries,
        loading,
        error,
        message,
        clearMessage,
        addCountry,
        editCountry,
        deleteCountry,
        getCountryById,
    };
};