import React, { useState, useEffect } from 'react';
import { Student } from '../types/student';
import { studentService } from "./api/studentService";
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);

  // Mock tenant_id for now
  const currentTenantId = 'trainer123';

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const fetchedStudents = await studentService.getStudents(currentTenantId);
      setStudents(fetchedStudents);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleAddStudent = async (student: Omit<Student, 'id'>) => {
    try {
      await studentService.addStudent(student);
      fetchStudents();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const handleUpdateStudent = async (student: Student) => {
    try {
      await studentService.updateStudent(student);
      fetchStudents();
      setEditingStudent(undefined);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    try {
      await studentService.deleteStudent(id);
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  const handleEditClick = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setEditingStudent(undefined);
    setShowForm(false);
  };

  return (
    <div>
      <h1>Student Management</h1>
      {!showForm && <button onClick={() => setShowForm(true)}>Add New Student</button>}

      {showForm ? (
        <StudentForm
          student={editingStudent}
          onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}
          onCancel={handleCancelForm}
        />
      ) : (
        <StudentList
          students={students}
          onEdit={handleEditClick}
          onDelete={handleDeleteStudent}
        />
      )}
    </div>
  );
};

export default StudentManagement;