import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function StudentList() {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);                      //state to hold all students
    const [message, setMessage] = useState("");

    useEffect(() => {
        // This code runs once when component mounts
        const fetchStudents = async () => {
            try {
                const res = await axios.get("http://localhost:8000/students");         // GET request
                setStudents(res.data);                                      // save response data to state
            } catch (error) {
                console.error("Error fetching students:", error);
                alert("Failed to fetch student data. Check console for details.");
            }
        };

        fetchStudents();                                                   // call the async function
    }, []);                                                                // empty dependency array means this runs only once

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            axios.delete(`http://localhost:8000/students/${id}`)
                .then(() => {
                    // Update state after deletion
                    setStudents(students.filter(student => student.id !== id));
                    setMessage("Student deleted successfully!");
                    setTimeout(() => setMessage(""), 3000);
                })
                .catch(err => {
                    console.error(err);
                    setMessage("Failed to delete student!");
                    setTimeout(() => setMessage(""), 3000);
                });
        }
    };

    const handleEdit = (id) => {
        navigate(`/edit-student/${id}`);
    }

    return (
        <div className="students-container">
            <h2>All Students</h2>

            {message && (
                <p className={message.includes("Failed") ? "message-error" : "message-success"}>
                    {message}
                </p>
            )}

            <table className="students-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Id</th>
                        <th>Course</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.name}</td>
                            <td>{student.id}</td>
                            <td>{student.course}</td>
                            <td>{student.age}</td>
                            <td>{student.city}</td>
                            <td>
                                <button className="edit-btn" onClick={() => handleEdit(student.id)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;