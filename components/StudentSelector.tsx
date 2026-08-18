"use client";

import { Student } from "../data/students";

type StudentSelectorProps = {
  students: Student[];
  selectedStudentId: number;
  onStudentChange: (studentId: number) => void;
};

export default function StudentSelector({
  students,
  selectedStudentId,
  onStudentChange,
}: StudentSelectorProps) {
  const selectedStudent = students.find(
    (student) => student.id === selectedStudentId
  );

  return (
    <section className="student-panel">
      <div className="student-panel-top">
        <div className="panel-label">Student</div>

        <div className="student-count">
          {students.length} students
        </div>
      </div>

      <div className="student-select-wrapper">
        <select
          id="student"
          className="student-select"
          value={selectedStudentId}
          onChange={(e) =>
            onStudentChange(Number(e.target.value))
          }
        >
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <div className="student-select-arrow">
          ▼
        </div>
      </div>

      {selectedStudent && (
        <div
          style={{
            marginTop: "10px",
            fontSize: "12px",
            color: "#6b7280",
          }}
        >
          Class: {selectedStudent.className}
        </div>
      )}
    </section>
  );
}