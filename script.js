const express = require('express');
const cors = require("cors");
const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Exercise + Diet Plans
const exercisePlans = {
    weightloss: {
        home: {
            description: "Home-based plan for weight loss.",
            image: "https://th.bing.com/th/id/OIP.oY9SD_y3w--EHbi9RVGXswHaKe?rs=1&pid=ImgDetMain",
            plan: [
                { time: "6:00 AM", activity: "30 min jogging" },
                { time: "7:00 AM", activity: "Healthy breakfast (oats + fruits)" },
                { time: "10:00 AM", activity: "Light stretching" },
                { time: "1:00 PM", activity: "Balanced lunch (grilled chicken/veg + salad)" },
                { time: "5:00 PM", activity: "20 min HIIT workout" },
                { time: "8:00 PM", activity: "Light dinner (soup + veggies)" }
            ]
        },
        gym: {
            description: "Gym-based plan for weight loss.",
            image: "https://i.pinimg.com/originals/3d/c0/e8/3dc0e8497651c29af3fb11a5ce8346c7.jpg",
            plan: [
                { time: "6:00 AM", activity: "Treadmill 20 min + strength training" },
                { time: "7:30 AM", activity: "Protein shake + eggs" },
                { time: "1:00 PM", activity: "Grilled chicken + quinoa + salad" },
                { time: "6:00 PM", activity: "Cardio + core workout" },
                { time: "8:30 PM", activity: "Light dinner (soup, salad)" }
            ]
        }
    },
    weightgain: {
        home: {
            description: "Home-based plan for weight gain.",
            image: "https://www.fitnesshealthforever.com/wp-content/uploads/2019/11/SkinnyGuys.jpg",
            plan: [
                { time: "7:00 AM", activity: "High-calorie breakfast (eggs, milk, oats)" },
                { time: "11:00 AM", activity: "Nuts + banana shake" },
                { time: "2:00 PM", activity: "Rice, dal, chicken/fish, veggies" },
                { time: "5:00 PM", activity: "Pushups + resistance training" },
                { time: "8:00 PM", activity: "Dinner rich in carbs + protein" }
            ]
        },
        gym: {
            description: "Gym-based plan for weight gain.",
            image: "https://i.pinimg.com/originals/60/01/61/600161026e4f3665955a62a2a4f9b897.jpg",
            plan: [
                { time: "6:00 AM", activity: "Strength training (chest/arms)" },
                { time: "8:00 AM", activity: "Protein shake + peanut butter toast" },
                { time: "1:00 PM", activity: "Brown rice + chicken curry" },
                { time: "6:00 PM", activity: "Weight lifting (back/legs)" },
                { time: "9:00 PM", activity: "High protein dinner (paneer/chicken/fish)" }
            ]
        }
    }
};

// API Endpoint
app.post('/getExercisePlan', (req, res) => {
    const { gender, age, height, weight, exerciseMode, goal } = req.body;

    if (!gender || !age || !height || !weight || !exerciseMode || !goal) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const normalizedGoal = goal.toLowerCase().replace(/\s/g, "");
    const normalizedMode = exerciseMode.toLowerCase();

    if (exercisePlans[normalizedGoal] && exercisePlans[normalizedGoal][normalizedMode]) {
        const plan = exercisePlans[normalizedGoal][normalizedMode];
        return res.json({
            planDescription: plan.description,
            planImage: plan.image,
            fullPlan: plan.plan
        });
    } else {
        return res.status(404).json({ error: 'Plan not found. Please check your goal/mode.' });
    }
});

// Start server
app.listen(3000, () => {
    console.log('✅ Server running on http://localhost:3000');
});
