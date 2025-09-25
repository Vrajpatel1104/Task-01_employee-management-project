
const EmployeeRow = ({ employee, onEdit, onDelete }) => {
  const { firstname, lastname, jobtitle, jobdescription, jobrole } = employee;
  return (
    <tr className="hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
      <td className="p-2 border-b border-r">{firstname}</td>
      <td className="p-2 border-b border-r">{lastname}</td>
      <td className="p-2 border-b border-r">{jobtitle}</td>
      <td className="p-2 border-b border-r">{jobdescription}</td>
      <td className="p-2 border-b border-r">{jobrole}</td>
      <td className="p-2 border-b flex space-x-3">
        <button className="bg-green-700 text-white px-4 py-2 rounded-md hover:scale-105" onClick={() => onEdit(employee.id)}>Edit</button>
        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:scale-105" onClick={() => onDelete(employee.id)}>Delete</button>
      </td>
    </tr>
  );
};

export default EmployeeRow;