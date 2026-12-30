
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  // Counter state
  const [count, setCount] = useState(0);

  // Student form state
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    email: "",
    department: "",
    phone: ""
  });

  const [submitted, setSubmitted] = useState(null);
  const [message, setMessage] = useState("");
  const [keyPressed, setKeyPressed] = useState("");

  // Button click event
  function handleClick() {
    setMessage("Welcome to React Event Handling!");
  }

  // Passing arguments
  function greet(name) {
    setMessage("Hello " + name + "!");
  }

  // Handling multiple inputs
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // Keyboard event
  function handleKeyDown(event) {
    setKeyPressed(event.key);
  }

  // Form submission
  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted({ ...formData });
    setMessage("Registration completed successfully!");
  }

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">
          React Event Handling
        </h1>
        <p className="text-muted">
          Event Handling and Controlled Forms
        </p>
      </div>

      {/* Button Events */}
      <div className="card shadow-sm p-4 mb-4">
        <h3>1. Button Event Handling</h3>

        <button
          className="btn btn-primary me-2"
          onClick={handleClick}
        >
          Click Me
        </button>

        <button
          className="btn btn-success"
          onClick={() => greet("Student")}
        >
          Greet Student
        </button>

        <p className="mt-3 fw-bold">{message}</p>
      </div>

      {/* Counter */}
      <div className="card shadow-sm p-4 mb-4">
        <h3>2. Counter Application</h3>

        <h2 className="text-primary">{count}</h2>

        <button
          className="btn btn-success me-2"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          className="btn btn-danger"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
      </div>

      {/* Keyboard Events */}
      <div className="card shadow-sm p-4 mb-4">
        <h3>3. Keyboard Event</h3>

        <input
          type="text"
          className="form-control"
          placeholder="Press any key"
          onKeyDown={handleKeyDown}
        />

        <p className="mt-2">
          Key pressed: <b>{keyPressed}</b>
        </p>
      </div>

      {/* Controlled Student Form */}
      <div className="card shadow-sm p-4 mb-4">
        <h3 className="text-primary mb-3">
          4. Student Registration Form
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Roll Number</label>
            <input
              type="text"
              className="form-control"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              placeholder="Enter roll number"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Department</label>
            <select
              className="form-select"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="EEE">EEE</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register Student
          </button>

        </form>
      </div>

      {/* Submitted Details */}
      {submitted && (
        <div className="card shadow-sm p-4 mb-4">
          <h3 className="text-success">Registration Details</h3>

          <p><b>Name:</b> {submitted.name}</p>
          <p><b>Roll Number:</b> {submitted.rollNo}</p>
          <p><b>Email:</b> {submitted.email}</p>
          <p><b>Department:</b> {submitted.department}</p>
          <p><b>Phone:</b> {submitted.phone}</p>
        </div>
      )}

    </div>
  );
}

export default App;
