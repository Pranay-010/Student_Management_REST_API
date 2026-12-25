
const db = require("../config/db");

// Register Student
exports.registerStudent = async (req, res) => {
    try {
        const { name, email, phone, course } = req.body;

        if (!name || !email || !course) {
            return res.status(400).json({
                message: "Name, email and course are required"
            });
        }

        const sql = `
            INSERT INTO students (name, email, phone, course)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            name, email, phone || null, course
        ]);

        res.status(201).json({
            message: "Student registered successfully",
            studentId: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// Get All Students
exports.getAllStudents = async (req, res) => {
    try {
        const [students] = await db.execute(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Student By ID
exports.getStudentById = async (req, res) => {
    try {
        const [students] = await db.execute(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(students[0]);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Student
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, phone, course } = req.body;

        if (!name || !email || !course) {
            return res.status(400).json({
                message: "Name, email and course are required"
            });
        }

        const [result] = await db.execute(
            `UPDATE students
             SET name = ?, email = ?, phone = ?, course = ?
             WHERE id = ?`,
            [name, email, phone || null, course, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
