// backend/server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Exercise Plans
const exercisePlans = {
  weightloss: {
    image: "https://tse3.mm.bing.net/th/id/OIP.8OC9d05OiKhTCHv24Y4F4QHaPG?w=736&h=1501&rs=1&pid=ImgDetMain&o=7&rm=3",
    fullPlan: [
      { time: "6:00 AM", activity: "30 min brisk walking", diet: "Warm lemon water + Oatmeal" },
      { time: "6:30 AM", activity: "15 min stretching", diet: "" },
      { time: "6:45 AM", activity: "10 min core exercises", diet: "" },
      { time: "7:00 AM", activity: "10 min skipping", diet: "" },
      { time: "7:10 AM", activity: "5 min meditation", diet: "" },
      { time: "6:00 PM", activity: "30 min cardio (running/cycling)", diet: "Protein shake + Fruit" },
      { time: "6:30 PM", activity: "15 min strength training", diet: "" },
      { time: "6:45 PM", activity: "20 min yoga", diet: "" },
      { time: "7:05 PM", activity: "10 min cool down walk", diet: "" },
      { time: "7:15 PM", activity: "10 min stretching", diet: "" },
    ]
  },
  weightgain: {
    image: "https://i.pinimg.com/originals/11/15/01/111501b3b5166665b4281ac07a78f541.jpg",
    fullPlan: [
      { time: "6:00 AM", activity: "30 min light jogging", diet: "High protein smoothie + Nuts" },
      { time: "6:30 AM", activity: "20 push-ups & squats", diet: "" },
      { time: "6:50 AM", activity: "15 min core exercises", diet: "" },
      { time: "7:05 AM", activity: "10 min skipping", diet: "" },
      { time: "7:15 AM", activity: "5 min warm-up & meditation", diet: "" },
      { time: "6:00 PM", activity: "45 min strength training", diet: "Chicken/fish + Brown rice" },
      { time: "6:50 PM", activity: "15 min stretching", diet: "" },
      { time: "7:05 PM", activity: "20 min bodyweight exercises", diet: "" },
      { time: "7:25 PM", activity: "10 min foam rolling", diet: "" },
      { time: "7:35 PM", activity: "10 min cool down walk", diet: "" },
    ]
  }
};

// API Endpoint
app.post("/getExercisePlan", (req, res) => {
  const { gender, age, height, weight, exerciseMode, goal } = req.body;

  if (!gender || !age || !height || !weight || !exerciseMode || !goal) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const normalizedGoal = goal.toLowerCase().replace(/\s/g, ""); // "weightloss" or "weightgain"

  if (exercisePlans[normalizedGoal]) {
    const plan = exercisePlans[normalizedGoal];
    return res.json({
      planDescription: `Customized ${normalizedGoal === "weightloss" ? "Weight Loss" : "Weight Gain"} plan for ${gender}, ${age} years old, ${weight}kg, ${height}cm`,
      planImage: plan.image,
      fullPlan: plan.fullPlan
    });
  } else {
    return res.status(404).json({ error: "Plan not found. Check goal/mode." });
  }
});

// Start server
app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
