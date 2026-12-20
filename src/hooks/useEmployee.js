import { useCrudList } from "./useCrudList";

const numericFields = ["age", "salary"]
export function useEmployee(){
    const {
    items: employees,
    sortOrder,
    loading,
    error,
    message,
    clearMessage,
    addItem: addEmployee,
    editItem: editEmployee,
    deleteItems: deleteEmployees,
    getItemById: getEmployeeById,
    sortByField,
} = useCrudList("employees", numericFields);

const totalSalary = employees.reduce((total, emp) => {
    return total + Number(emp.salary);
  }, 0);

  return{
    employees,
    totalSalary,
    sortOrder,
    loading,
    error,
    message,
    clearMessage,
    addEmployee,
    editEmployee,
    deleteEmployees,
    getEmployeeById,
    sortByField,
}
}



