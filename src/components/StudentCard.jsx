
export default function StudentCard({ student, onView }) {
  return (
    <article className="card">
      <h2>{student.name}</h2>

      <p className="muted">{student.registerNumber}</p>

      <p>{student.department}</p>

      <p>
        CGPA: <strong>{student.cgpa.toFixed(2)}</strong>
      </p>

      <span className={`badge ${student.status.toLowerCase().replace(" ", "-")}`}>
        {student.status}
      </span>

      <button
        className="btn"
        onClick={() => onView(student)}
      >
        View Details
      </button>
    </article>
  );
}
