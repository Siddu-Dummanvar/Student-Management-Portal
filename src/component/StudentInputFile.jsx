import React, { useState } from 'react';
import './StudentInputFile.css';

const StudentInputFile = () => {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    const [stdDetails, setStdDetails] = useState([]);
    const [displayedStudents, setDisplayedStudents] = useState([]);

    const handleFormSubmit = (event) => {
        event.preventDefault();

        setStdDetails([ ...stdDetails,
            { name, age, course }
        ]);

        setName("");
        setAge("");
        setCourse("");
    };

    const printDetails = () => {
        setDisplayedStudents(stdDetails);
    };

    const deleteStudent = (index) => {
        setStdDetails(stdDetails.filter((student, i) => i !== index));
        setDisplayedStudents(
            displayedStudents.filter((student, i) => i !== index)
        );
    };

    return (
        <div className="student-container">

            <section className="form-section">

                <form onSubmit={handleFormSubmit}>

                    <label>Name</label>
                    <input type="text" className="input-field" value={name}  onChange={(e) => setName(e.target.value)} required pattern="[A-Za-z ]+" placeholder="Enter your name"
                     />

                    <label>Age</label>
                    <input className="input-field"
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                        max={100}
                         placeholder="Enter your age"
                    />

                    <label>Course</label>
                    <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        required className="input-field"
                    >
                        <option value="">Select Course</option>
                        <option value="Java">Java</option>
                        <option value="React">React</option>
                        <option value="Spring Boot">Spring Boot</option>
                        <option value="Python">Python</option>
                    </select>

                    <button type="submit" className='add_btn'>
                        Add Student
                    </button>

                </form>

                <button className="print-btn" type="button" onClick={printDetails}>
                    Print Students
                </button>

            </section>

            <table className="student-table">

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {displayedStudents.map((student, index) => (
                        <tr key={index}>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.course}</td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => deleteStudent(index)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
};

export default StudentInputFile;