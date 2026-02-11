const db = require("../db");

// Add new user (personal info)
exports.addUser = (req, res) => {
    const { name, email, phone, summary } = req.body;

    const query = "INSERT INTO users (name, email, phone, summary) VALUES (?, ?, ?, ?)";
    db.query(query, [name, email, phone, summary], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(201).json({ message: "User added", userId: result.insertId });
    });
};

// Get all users
exports.getAllUsers = (req, res) => {
    const query = "SELECT * FROM users ORDER BY date_added DESC";
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });
        res.json(results);
    });
};

// Add work experience
exports.addWork = (req, res) => {
    const userId = req.params.userId;
    const { company, position, start_date, end_date, description } = req.body;

    const query = "INSERT INTO work_experience (user_id, company, position, start_date, end_date, description) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(query, [userId, company, position, start_date, end_date, description], (err, result) => {
        if (err) return res.status(500).json({ message: "Database error" });
        res.status(201).json({ message: "Work experience added" });
    });
};

// Add education
exports.addEducation = (req, res) => {
    const userId = req.params.userId;
    const { degree, institution, start_year, end_year, description } = req.body;

    const query = "INSERT INTO education (user_id, degree, institution, start_year, end_year, description) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(query, [userId, degree, institution, start_year, end_year, description], (err, result) => {
        if (err) return res.status(500).json({ message: "Database error" });
        res.status(201).json({ message: "Education added" });
    });
};

// Add skill
exports.addSkill = (req, res) => {
    const userId = req.params.userId;
    const { skill_name, proficiency } = req.body;

    const query = "INSERT INTO skills (user_id, skill_name, proficiency) VALUES (?, ?, ?)";
    db.query(query, [userId, skill_name, proficiency], (err, result) => {
        if (err) return res.status(500).json({ message: "Database error" });
        res.status(201).json({ message: "Skill added" });
    });
};

// Get full CV by user ID (for table view or PDF generation)
exports.getUserCV = (req, res) => {
    const userId = req.params.userId;

    const userQuery = "SELECT * FROM users WHERE id = ?";
    const workQuery = "SELECT * FROM work_experience WHERE user_id = ?";
    const educationQuery = "SELECT * FROM education WHERE user_id = ?";
    const skillsQuery = "SELECT * FROM skills WHERE user_id = ?";

    db.query(userQuery, [userId], (err, user) => {
        if (err) return res.status(500).json({ message: "Database error" });
        if (user.length === 0) return res.status(404).json({ message: "User not found" });

        db.query(workQuery, [userId], (err, work) => {
            if (err) return res.status(500).json({ message: "Database error" });

            db.query(educationQuery, [userId], (err, education) => {
                if (err) return res.status(500).json({ message: "Database error" });

                db.query(skillsQuery, [userId], (err, skills) => {
                    if (err) return res.status(500).json({ message: "Database error" });

                    res.json({
                        personal: user[0],
                        work,
                        education,
                        skills
                    });
                });
            });
        });
    });
};
