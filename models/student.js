const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    id: { type: Number, required: true, unique: true },
    course: { type: String, required: true },
    age: { type: Number },
    city: { type: String }
}, { timestamps: true });

const student = mongoose.model('student', studentSchema);

module.exports = student;