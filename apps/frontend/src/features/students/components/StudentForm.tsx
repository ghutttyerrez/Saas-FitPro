import React, { useState, useEffect } from 'react';
import { Student } from '../../types/student';

interface StudentFormProps {
  student?: Student; // Optional, for editing
  onSubmit: (student: Omit<Student, 'id'> | Student) => void;
  onCancel: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ student, onSubmit, onCancel }) => {
  const [name, setName] = useState(student?.name || '');
  const [email, setEmail] = useState(student?.email || '');
  const [tenantId, setTenantId] = useState(student?.tenant_id || 'trainer123'); // Mock tenant_id

  useEffect(() => {
    if (student) {
      setName(student.name);
      setEmail(student.email);
      setTenantId(student.tenant_id);
    }
  }, [student]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Name and Email are required.');
      return;
    }
    onSubmit(student ? { ...student, name, email, tenant_id: tenantId } : { name, email, tenant_id: tenantId });
  };

  return (
    <div>
      <h2>{student ? 'Edit Student' : 'Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {/* Tenant ID is mocked for now, will be handled by auth later */}
        {/* <div>
          <label>Tenant ID:</label>
          <input type="text" value={tenantId} onChange={(e) => setTenantId(e.target.value)} />
        </div> */}
        <button type="submit">{student ? 'Update' : 'Add'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
};

export default StudentForm;