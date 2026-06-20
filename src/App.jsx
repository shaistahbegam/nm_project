import React, { useState } from "react";
import "./App.css";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const deleteAssignment = (id) => {
    setAssignments(
      assignments.filter((item) => item.id !== id)
    );
  };

  const editAssignment = (id) => {
    const newTitle = prompt("Enter New Title");

    if (!newTitle) return;

    setAssignments(
      assignments.map((item) =>
        item.id === id
          ? { ...item, title: newTitle }
          : item
      )
    );
  };

  const today = new Date().toISOString().split("T")[0];

  const processedAssignments = assignments.map(
    (assignment) => {
      if (
        assignment.status === "Pending" &&
        assignment.dueDate < today
      ) {
        return {
          ...assignment,
          status: "Late",
        };
      }
      return assignment;
    }
  );

  const filteredAssignments =
    processedAssignments.filter(
      (assignment) =>
        (filterSubject === "All" ||
          assignment.subject ===
            filterSubject) &&
        assignment.title
          .toLowerCase()
          .includes(search.toLowerCase())
    );

  const totalCount =
    processedAssignments.length;

  const submittedCount =
    processedAssignments.filter(
      (a) => a.status === "Submitted"
    ).length;

  const pendingCount =
    processedAssignments.filter(
      (a) => a.status === "Pending"
    ).length;

  const lateCount =
    processedAssignments.filter(
      (a) => a.status === "Late"
    ).length;

  return (
    <div className="container">
      <header>
        <h1>
          College Assignment Submission Tracker
        </h1>
        <p>Faculty Dashboard</p>
      </header>

      <div className="dashboard">
        <div className="card total">
          <h2>{totalCount}</h2>
          <p>Total</p>
        </div>

        <div className="card submitted">
          <h2>{submittedCount}</h2>
          <p>Submitted</p>
        </div>

        <div className="card pending">
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>

        <div className="card late">
          <h2>{lateCount}</h2>
          <p>Late</p>
        </div>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        <button onClick={addAssignment}>
          Add Assignment
        </button>
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search Assignment"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={filterSubject}
          onChange={(e) =>
            setFilterSubject(
              e.target.value
            )
          }
        >
          <option value="All">
            All Subjects
          </option>

          {[
            ...new Set(
              processedAssignments.map(
                (a) => a.subject
              )
            ),
          ].map((subject) => (
            <option
              key={subject}
              value={subject}
            >
              {subject}
            </option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map(
            (assignment) => (
              <tr key={assignment.id}>
                <td>
                  {assignment.title}
                </td>

                <td>
                  {assignment.subject}
                </td>

                <td>
                  {assignment.dueDate}
                </td>

                <td>
                  <select
                    value={
                      assignment.status
                    }
                    onChange={(e) =>
                      updateStatus(
                        assignment.id,
                        e.target.value
                      )
                    }
                  >
                    <option>
                      Pending
                    </option>
                    <option>
                      Submitted
                    </option>
                    <option>
                      Late
                    </option>
                  </select>
                </td>

                <td>
                  <button
                    className="editBtn"
                    onClick={() =>
                      editAssignment(
                        assignment.id
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="deleteBtn"
                    onClick={() =>
                      deleteAssignment(
                        assignment.id
                      )
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <footer>
        Developed by Shaistah Begam
      </footer>
    </div>
  );
}

export default App;