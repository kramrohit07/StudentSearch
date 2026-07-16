const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

router.get("/:id", async (req, res) => {

    try {
        console.log("Searching for:", req.params.id);

        const student = await Student.findOne({
            studentId: req.params.id
        });
         console.log(student);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.json(student);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;