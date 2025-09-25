import EmployeeRow from './EmployeeRow'

function EmployeeTable({ employees, onEdit, onDelete, onAddEmployee }) {
  console.log('Table employees:', employees);
  return (
    <div>
      <button className='bg-blue-500 text-white px-4 py-2 rounded-md mb-5 hover:scale-105' onClick={onAddEmployee}>Add Employee</button>
      <table className='min-w-full bg-white border border-gray-800 rounded-lg shadow-md'>
        <thead className='bg-gray-200'>
          <tr className='text-left'>
            <th className='p-2 border-r border-b'>First Name</th>
            <th className='p-2 border-r border-b'>Last Name</th>
            <th className='p-2 border-r border-b'>Job Title</th>
            <th className='p-2 border-r border-b'>Job Description</th>
            <th className='p-2 border-r border-b'>Job Role</th>
            <th className='p-2 border-b'>Actions</th>
          </tr>
      </thead>
      <tbody className='divide-y divide-gray-300'>
        {employees.map((employee) => (
          <EmployeeRow 
            key={employee.id} 
            employee={employee} 
            onEdit={onEdit} 
            onDelete={onDelete} 
          />
        ))}
      </tbody>
      </table>
    </div>
  )
}

export default EmployeeTable