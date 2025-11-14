const mongoose = require("mongoose");
const Course = require("./models/Course");
require("dotenv").config();

// 🧩 MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");
    await seedCourses();
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

async function seedCourses() {
  try {
    console.log("🌱 Starting course seeding...");

    const courses = [
      // 👶 KIDS
      {
        title: "Fun Science Experiments for Kids",
        description:
          "Learn basic science through fun experiments and visual demos.",
        videoUrl:
          "https://www.youtube.com/watch?v=jIMihpDmBpY&list=PLtGnc7zvQOUEUim5xF_f2q1sK7i8Rw2ey",
        progress: 0,
        category: "Kids",
      },
      {
        title: "Math for Kids – Counting & Shapes",
        description:
          "Fun math lessons for children covering counting, shapes, and patterns.",
        videoUrl:
          "https://www.youtube.com/watch?v=bGetqbqDVaA&list=PLmVEVE12z3d9Pp-P6W7fYF2FQYOn6Ahtf",
        progress: 0,
        category: "Kids",
      },

      // 👧 TEENS
      {
        title: "Introduction to Coding for Teens",
        description:
          "Start coding with basic JavaScript and interactive projects.",
        videoUrl:
          "https://www.youtube.com/watch?v=W6NZfCO5SIk&list=PLWKjhJtqVAbkyK98aD8iCw4K7oR7Z4r3c",
        progress: 0,
        category: "Teens",
      },
      {
        title: "Physics Made Easy",
        description:
          "Visual explanations of physics principles with real-life examples.",
        videoUrl:
          "https://www.youtube.com/watch?v=Ilg3gGewQ5U&list=PL8dPuuaLjXtN0ge7yDk_UA0ldZJdhwkoV",
        progress: 0,
        category: "Teens",
      },

      // 🎓 COLLEGE
      {
        title: "Web Development Crash Course",
        description: "Full beginner course on HTML, CSS, and JavaScript.",
        videoUrl:
          "https://www.youtube.com/watch?v=nu_pCVPKzTk&list=PL4cUxeGkcC9jLYyp2Aoh6hcWuxFDX6PBJ",
        progress: 0,
        category: "College",
      },
      {
        title: "Database Fundamentals",
        description:
          "Learn databases and SQL concepts for modern web applications.",
        videoUrl:
          "https://www.youtube.com/watch?v=HXV3zeQKqGY&list=PLBlnK6fEyqRj9lldk2fAqvXdKeGzT9X28",
        progress: 0,
        category: "College",
      },

      // 💼 CAREER
      {
        title: "Soft Skills for Students & Professionals",
        description:
          "Develop communication, teamwork, and leadership skills.",
        videoUrl:
          "https://www.youtube.com/watch?v=HAnw168huqA&list=PLbpi6ZahtOH7wX6xlQJ7y7vYB2k5AqGjZ",
        progress: 0,
        category: "Career",
      },
      {
        title: "Career Planning & Motivation",
        description:
          "Guidance and motivation for students to build a successful career.",
        videoUrl:
          "https://www.youtube.com/watch?v=1ZYbU82GVz4&list=PLxYHR6-vNjRluqMkkP8mK5kYrFT8bYwRB",
        progress: 0,
        category: "Career",
      },
    ];

    await Course.deleteMany(); // Clear old data
    await Course.insertMany(courses); // Insert new data

    console.log("🎉 Courses seeded successfully!");
  } catch (err) {
    console.error("❌ Seeding error:", err);
  } finally {
    mongoose.connection.close();
  }
}
