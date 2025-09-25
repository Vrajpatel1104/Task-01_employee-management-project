import { useState, useEffect } from 'react';

function EmployeeForm({ addEmployee, updateEmployee, editingEmployee, setSubmitted, cancelEdit }) {
  const [form, setForm] = useState({
    id: Date.now(), 
    firstname: '',
    lastname: '',
    jobtitle: '',
    jobdescription: '',
    jobrole: ''
  });

  useEffect(() => {
    if (editingEmployee) {
      setForm(editingEmployee);
    } else {
      setForm({
        id: Date.now(),
        firstname: '',
        lastname: '',
        jobtitle: '',
        jobdescription: '',
        jobrole: ''
      });
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmployee) {
      updateEmployee(form);
    } else {
      addEmployee(form);
    }
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 form-container">
      <h3 className='text-lg font-bold mb-4'>{editingEmployee ? 'Edit' : 'Employee'} Register Form</h3>
        <label htmlFor="firstname" className='mb-2'>First Name:</label>
        <input
          type="text"
          id="firstname"
          name="firstname"
          required
          value={form.firstname}
          onChange={handleChange}
          className='mb-4 border-2 border-gray-300 p-2 rounded w-full'
        />
      <div>
        <label htmlFor="lastname" className='mb-2'>Last Name:</label>
        <input
          type="text"
          id="lastname"
          name="lastname"
          required
          value={form.lastname}
          onChange={handleChange}
          className='mb-4 border-2 border-gray-300 p-2 rounded w-full'
        />
      </div>
      <div>
        <label htmlFor="jobtitle" className='mb-2'>Job Title:</label>
        <input
          type="text"
          id="jobtitle"
          name="jobtitle"
          required
          value={form.jobtitle}
          onChange={handleChange}
          className='mb-4 border-2 border-gray-300 p-2 rounded w-full'
        />
      </div>
      <div>
        <label htmlFor="jobdescription" className='mb-2'>Job Description:</label>
        <input
          type="text"
          id="jobdescription"
          name="jobdescription"
          required
          value={form.jobdescription}
          onChange={handleChange}
          className='mb-4 border-2 border-gray-300 p-2 rounded w-full'
        />
      </div>
      <div>
        <label htmlFor="jobrole" className='mb-2'>Job Role:</label>
        <input
          type="text"
          id="jobrole"
          name="jobrole"
          required
          value={form.jobrole}
          onChange={handleChange}
          className='mb-4 border-2 border-gray-300 p-2 rounded w-full'
        />
      </div>
      <div className='mb-4'>
        <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors duration-200 hover:scale-105'>
          {editingEmployee ? 'Update Employee' : 'Add Employee'}
        </button>
        {editingEmployee && (
          <button type="button" onClick={cancelEdit} className="ml-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors duration-200 hover:scale-105">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;