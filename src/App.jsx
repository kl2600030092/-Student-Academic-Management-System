
import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import { students } from "./data/students";

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const openDetails = (student) => {
    setSelectedStudent(student);
  };

  const closeDetails = () => {
    setSelectedStudent(null);
  };

  return (
    <>
      <Header
        title="Student Academic Management System"
        total={students.length}
      />

      <main>
        <StudentList
          students={students}
          onView={openDetails}
        />
      </main>

      <Modal
        isOpen={selectedStudent !== null}
        onClose={closeDetails}
        title="Student Details"
      >
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </>
  );
}
