import { Student } from "../types/student";

// Mock data for demonstration purposes
const mockStudents: Student[] = [
  {
    id: "1",
    name: "Alice Smith",
    email: "alice@example.com",
    tenant_id: "trainer123",
  },
  {
    id: "2",
    name: "Bob Johnson",
    email: "bob@example.com",
    tenant_id: "trainer123",
  },
];

export const studentService = {
  getStudents: async (tenantId: string): Promise<Student[]> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockStudents.filter((student) => student.tenant_id === tenantId);
  },

  addStudent: async (student: Omit<Student, "id">): Promise<Student> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newStudent = { ...student, id: String(mockStudents.length + 1) };
    mockStudents.push(newStudent);
    return newStudent;
  },

  updateStudent: async (student: Student): Promise<Student> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockStudents.findIndex((s) => s.id === student.id);
    if (index > -1) {
      mockStudents[index] = student;
      return student;
    }
    throw new Error("Student not found");
  },

  deleteStudent: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockStudents.findIndex((s) => s.id === id);
    if (index > -1) {
      mockStudents.splice(index, 1);
      return;
    }
    throw new Error("Student not found");
  },
};

