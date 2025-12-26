const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// CREATE a new course
router.post("/", async (req, res) => {
    try {
        const courseData = {
            title: req.body["title"],
            description: req.body["description"],
            instructor: req.body["instructor"],
            price: req.body["price"],
            category: req.body["category"],
            enrolledStudents: req.body["enrolledStudents"] || 0
        };

        const newCourse = await Course.create(courseData);

        res.status(201);
        res.json(newCourse);
    } catch (error) {
        res.status(400);
        res.json({ message: "Error creating course", error: error.message });
    }
});

// READ all courses
router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching courses", error: error.message });
    }
});

// READ one course by ID
router.get("/:id", async (req, res) => {
    try {
        const id = req.params["id"];
        const course = await Course.findById(id);

        if (!course) {
            res.status(404);
            return res.json({ message: "Course not found" });
        }

        res.json(course);
    } catch (error) {
        res.status(400);
        res.json({ message: "Invalid ID", error: error.message });
    }
});

// UPDATE course by ID
router.put("/:id", async (req, res) => {
    try {
        const id = req.params["id"];

        const result = await Course.updateOne(
            { _id: id },
            { $set: req.body }
        );

        if (result.matchedCount === 0) {
            res.status(404);
            return res.json({ message: "Course not found" });
        }

        const updatedCourse = await Course.findById(id);

        res.json(updatedCourse);
    } catch (error) {
        res.status(400);
        res.json({ message: "Error updating course", error: error.message });
    }
});

// DELETE course by ID
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params["id"];

        const result = await Course.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            res.status(404);
            return res.json({ message: "Course not found" });
        }

        res.json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(400);
        res.json({ message: "Error deleting course", error: error.message });
    }
});

module.exports = router;