// const express = require('express');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const cors = require("cors");
// dotenv.config();

// const Student = require('./models/student');

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('student Record API is running');
// });


// /*app.post('/students', async (req, res) => {
//     try {
//         const student = new Student(req.body);
//         await student.save();
//         res.status(201).send(student);
//     } catch (err) {
//         res.status(400).send({ error: err.message })
//     }
// });*/


// app.get('/students', async (req, res) => {
//     try {
//         const students = await Student.find();
//         res.send(students);
//     } catch (err) {
//         res.status(500).send({ error: err.message });
//     }
// });


// app.get('/students/:id', async (req, res) => {
//     try {
//         const id = Number(req.params.id);
//         if (isNaN(id)) {
//             return res.status(400).send({ error: "Invalid student ID.It must be a number" });
//         }
//         const student = await Student.findOne(
//             { id: id }
//         );
//         if (!student) {
//             return res.status(404).send({ error: "Student not found" });
//         }
//         res.send(student);
//     } catch (err) {
//         res.status(400).send({ error: err.message });
//     }
// });


// app.post('/students', async (req, res) => {
//     try {
//         const { name, id, course, age, city } = req.body;

//         if (!name || !course) {
//             return res.status(400).send({ error: "Name and Course are required fields." });      //Validation
//         }
//         const student = new Student(req.body);
//         await student.save();                                                                    // create new student

//         res.status(200).send(student);
//     } catch (err) {
//         res.status(400).send({ error: err.message });
//     }
// });


// app.put('/students/:id', async (req, res) => {
//     try {
//         const id = Number(req.params.id);                                                               // take id from URL and convert id to number
//         if (isNaN(id)) {
//             return res.status(400).send({ error: "Invalid student ID. It must be a number" });          // Check if id is a valid number
//         }

//         const updates = req.body;                // take updated data from request body

//         //Validation: check if request body has any data
//         if (Object.keys(updates).length === 0) {
//             return res.status(404).send({ error: "No data provided for update." });
//         }

//         //Find student by id and update it
//         const student = await Student.findOneAndUpdate(
//             { id: id },                                              // which student to update (using the field 'id')
//             updates,                                                 // what data to update
//             { new: true }                                            // return the updated document
//         );

//         if (!student) {
//             return res.status(404).send({ error: "Student not found" });
//         }
//         res.send(student);
//     } catch (err) {
//         res.status(400).send({ error: err.message });
//     }
// });


// app.delete('/students/:id', async (req, res) => {
//     try {
//         const id = Number(req.params.id);
//         if (isNaN(id)) {
//             return res.status(400).send({ error: "Invalid student ID. It must be a number" });
//         }
//         //Find student by id and update it
//         const student = await Student.findOneAndDelete(
//             { id: id }
//         );
//         if (!student) {
//             return res.status(404).send({ error: "Student not found" });
//         }
//         res.send({ message: `Student with ID ${id} deleted successfully.` });
//     } catch (err) {
//         res.status(400).send({ error: err.message });
//     }
// });


// const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/studentDB';
// mongoose.connect(mongoURI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
//     .then(() => {
//         console.log('MongoDB connected');
//         const PORT = process.env.PORT || 8000;
//         app.listen(PORT, () => {
//             console.log(`Server running on http://localhost:${PORT}`);
//         });
//     })
//     .catch(err => {
//         console.log('MongoDB connection error:', err.message);
//         process.exit(1);
//     });

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require("cors");

// Load environment variables
dotenv.config();

const Student = require('./models/student');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default route (to test API)
app.get('/', (req, res) => {
    res.send('Student Record API is running successfully 🚀');
});

// Get all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

// Get student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (isNaN(id)) {
            return res.status(400).send({ error: "Invalid student ID. It must be a number." });
        }

        const student = await Student.findOne({ id });
        if (!student) {
            return res.status(404).send({ error: "Student not found." });
        }
        res.send(student);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

// Add new student
app.post('/students', async (req, res) => {
    try {
        const { name, id, course } = req.body;

        if (!name || !course) {
            return res.status(400).send({ error: "Name and Course are required fields." });
        }

        const student = new Student(req.body);
        await student.save();

        res.status(201).send(student);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

// Update student
app.put('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (isNaN(id)) {
            return res.status(400).send({ error: "Invalid student ID. It must be a number." });
        }

        const updates = req.body;

        if (Object.keys(updates).length === 0) {
            return res.status(400).send({ error: "No data provided for update." });
        }

        const student = await Student.findOneAndUpdate({ id }, updates, { new: true });

        if (!student) {
            return res.status(404).send({ error: "Student not found." });
        }

        res.send(student);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

// Delete student
app.delete('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (isNaN(id)) {
            return res.status(400).send({ error: "Invalid student ID. It must be a number." });
        }

        const student = await Student.findOneAndDelete({ id });

        if (!student) {
            return res.status(404).send({ error: "Student not found." });
        }

        res.send({ message: `Student with ID ${id} deleted successfully.` });
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

// MongoDB connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/studentDB';

mongoose.connect(mongoURI)
    .then(() => {
        console.log('✅ MongoDB connected');
        const PORT = process.env.PORT || 8000;
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.log('❌ MongoDB connection error:', err.message);
        process.exit(1);
    });
