const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    studentId: String,
    name: String,
    branch: String,
    year: Number,
    email: String,
    photo: String
});

// If your MongoDB collection is named "Student"
module.exports = mongoose.model("Student", studentSchema, "Student");