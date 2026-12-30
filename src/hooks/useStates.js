import { useCrudList } from "./useCrudList";

export function useStates(){
  const {
    items: states,
    loading,
    error,
    message,
    clearMessage,
    addItem: addState,
    editItem: editState,
    deleteItems: deleteStates,
    getItemById: getStateById,
  } = useCrudList("states");

  return {
        states,
        loading,
        error,
        message,
        clearMessage,
        addState,
        editState,
        deleteStates,
        getStateById,
    };
};