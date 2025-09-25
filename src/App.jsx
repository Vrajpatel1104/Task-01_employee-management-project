import { useState, useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

function App() {
  const [employees, setEmployees] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Log the employees whenever they change (Only for debugging purposes)
  useEffect(() => {
    console.log('Employee list updated:', employees);
  }, [employees]);

  const onSubmitted = (status) => {
    setIsSubmitted(status);
    setEditingEmployee(null); // Reset editing state when form is submitted
  };  

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
    setIsSubmitted(true);
  };

  const updateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
    setIsSubmitted(true);
    setEditingEmployee(null);
  };
  const onEdit = (id) => {
    const employeeToEdit = employees.find((emp) => emp.id === id);
    setEditingEmployee(employeeToEdit);
    setIsSubmitted(false);
  };
  const onDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const cancelEdit = () => {
    setEditingEmployee(null);
    setIsSubmitted(true);
  };

  return (
    <div className="App container mx-auto p-4 flex flex-col items-center">
      <h1 className='text-3xl font-bold mt-10 mb-10'>Employee Management</h1>
      {!isSubmitted ? (
        <EmployeeForm
          addEmployee={addEmployee}
          updateEmployee={updateEmployee}
          editingEmployee={editingEmployee}
          setSubmitted={onSubmitted}
          cancelEdit={cancelEdit}
        />
      ) : (
          <EmployeeTable
            employees={employees}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddEmployee={() => setIsSubmitted(false)}
          />
      )}
    </div>
  );
}

export default App;