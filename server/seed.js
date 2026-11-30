const mongoose = require("mongoose");
require("dotenv").config();
const Course = require("./models/Course");
const Lesson = require("./models/Lesson");

const data = [
  { title: "Math Basics", description: "Numbers, addition and subtraction made fun", lessons: [
    ["Counting 1 to 100", "Learn to count numbers from 1 to 100 using fun objects."],
    ["Adding Numbers", "Add two numbers together, like 2 apples + 3 apples = 5 apples."],
    ["Subtracting Numbers", "Take numbers away, like 5 candies - 2 candies = 3 candies."] ]},
  { title: "English Reading", description: "Alphabets, words and simple stories", lessons: [
    ["The Alphabet", "Learn all 26 letters from A to Z with sounds."],
    ["Simple Words", "Read easy words like cat, dog, sun and book."],
    ["Short Stories", "Read a short story about a clever fox and a crow."] ]},
  { title: "Science Fun", description: "Explore animals, plants and the world", lessons: [
    ["Plants and Trees", "Plants make food from sunlight, water and air."],
    ["Animals Around Us", "Learn about pets, farm animals and wild animals."],
    ["The Solar System", "Our Sun has eight planets going around it."] ]},
  { title: "Drawing and Art", description: "Colors, shapes and creativity", lessons: [
    ["Primary Colors", "Red, blue and yellow can be mixed to make new colors."],
    ["Basic Shapes", "Draw circles, squares and triangles to make pictures."] ]},
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Lesson.deleteMany({});
  await Course.deleteMany({});
  for (const c of data) {
    const course = await Course.create({ title: c.title, description: c.description });
    for (const [title, content] of c.lessons) {
      await Lesson.create({ title, content, courseId: course._id });
    }
  }
  console.log("Seeded successfully");
  process.exit();
})();