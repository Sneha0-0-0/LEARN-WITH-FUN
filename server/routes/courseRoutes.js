const express = require("express");
const Course = require("../models/Course");
const User = require("../models/User");
const router = express.Router();

// ✅ GET all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ CREATE new course
router.post("/", async (req, res) => {
  try {
    const { title, description, videoUrl } = req.body;
    const newCourse = new Course({
      title,
      description,
      videoUrl,
      progress: 0,
    });
    await newCourse.save();
    res.json({ message: "Course created successfully", course: newCourse });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
// ✅ ENROLL a user in a course (with individual progress)
router.post("/enroll/:courseId", async (req, res) => {
  try {
    const { userId } = req.body;
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const alreadyEnrolled = course.students.some(
      (s) => s.userId.toString() === userId
    );

    if (!alreadyEnrolled) {
      course.students.push({ userId, progress: 0 });
      await course.save();
    }

    res.json({ message: "✅ Enrolled successfully", course });
  } catch (err) {
    console.error("Enroll Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ UPDATE course progress for a specific user
router.put("/progress/:courseId", async (req, res) => {
  try {
    const { userId, progress } = req.body;
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const student = course.students.find(
      (s) => s.userId.toString() === userId
    );

    if (!student)
      return res.status(400).json({ message: "User not enrolled in this course" });

    student.progress = Math.min(100, Math.max(0, progress));
    await course.save();

    res.json({ message: "Progress updated", course });
  } catch (err) {
    console.error("Progress update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


// ✅ DASHBOARD SUMMARY (per-user progress)
router.get("/dashboard/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const courses = await Course.find({ "students.userId": userId });

    // Calculate user-specific progress
    let totalProgress = 0;
    let count = 0;

    courses.forEach((c) => {
      const s = c.students.find((st) => st.userId.toString() === userId);
      if (s) {
        totalProgress += s.progress || 0;
        count++;
      }
    });

    const progress = count > 0 ? Math.round(totalProgress / count) : 0;

    const achievements = [];
    if (count > 0) achievements.push({ title: "Joined Your First Course", icon: "🎉" });
    if (progress >= 25) achievements.push({ title: "Reached 25% Progress", icon: "🔥" });
    if (progress >= 50) achievements.push({ title: "Halfway There!", icon: "🏅" });
    if (progress >= 100) achievements.push({ title: "Completed All Courses!", icon: "🎓" });

    res.json({ progress, achievements, courses });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


// ✅ GET single course (keep it below)
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    console.error("Error fetching course:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
