import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";


function AddStudentPage() {
    const [name, setName] = useState("");                                                             // Step 1: Create state for each input
    const [id, setId] = useState("");
    const [course, setCourse] = useState("");
    const [age, setAge] = useState("");
    const [city, setCity] = useState("");

    const { id: studentId } = useParams(); // studentId exists only if editing
    useEffect(() => {
        if (studentId) { // Only fetch if editing
            axios.get(`http://localhost:8000/students/${studentId}`)
                .then(res => {
                    const student = res.data;
                    setName(student.name);
                    setId(student.id);
                    setCourse(student.course);
                    setAge(student.age);
                    setCity(student.city);
                })
                .catch(err => console.error("Error fetching student:", err));
        }
    }, [studentId]);

    const handleSubmit = async (e) => {
        e.preventDefault();                                         //prevent page reload

        //step1:Prepare the data to send
        const studentData = {
            name,
            id,
            course,
            age,
            city
        };
        //step2: Send POST/PUT request to backend
        try {
            if (studentId) {                                                 // Editing: PUT request
                await axios.put(`http://localhost:8000/students/${id}`, studentData);
                alert("Student updated successfully!");                     //show success message
            } else {
                await axios.post("http://localhost:8000/students", studentData);
                alert("Student added successfully!");
            }

            //step3: clear form fields(optional)
            setName("");
            setId("");
            setCourse("");
            setAge("");
            setCity("");
        } catch (error) {
            console.error("Error saving student:", error);
            alert("Failed to save student. Check console for error.")
        }
    };


    return (
        <div className="form-container">
            <h2>{studentId ? "Edit Student" : "Add New Student"}</h2>
            <form onSubmit={handleSubmit} className="form">
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Id:</label>
                    <input
                        type="number"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Course:</label>
                    <input
                        type="text"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Age:</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    />
                </div>
                <div>
                    <label>City:</label>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <button type="submit">
                    {studentId ? "Update Student" : "Add Student"}
                </button>
            </form>
        </div>
    );
}

export default AddStudentPage;