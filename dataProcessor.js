require('dotenv').config();

const { workoutCalculator } = require('./workoutReader');
const { healthMetricsCounter } = require('./healthReader');

async function processFiles() {
  try {
    const userName = process.env.USER_NAME;
    const weeklyGoal = parseInt(process.env.WEEKLY_GOAL, 10);

    console.log(`Processing data for: ${userName}`);

    console.log('📁 Reading workout data...');
    const workoutData = await workoutCalculator('./data/workouts.csv');

    console.log('📁 Reading health data...');
    const healthEntries = await healthMetricsCounter('./data/health-metrics.json');

    console.log('\n=== SUMMARY ===');
    console.log(`Workouts found: ${workoutData.totalWorkouts}`);
    console.log(`Total workout minutes: ${workoutData.totalMinutes}`);
    console.log(`Health entries found: ${healthEntries}`);
    console.log(`Weekly goal: ${weeklyGoal} minutes`);

    if (workoutData.totalMinutes >= weeklyGoal) {
      console.log(`🎉 Congratulations ${userName}! You have exceeded your weekly goal!`);
    } else {
      const remaining = weeklyGoal - workoutData.totalMinutes;
      console.log(`Keep going ${userName}! You need ${remaining} more minutes to reach your goal.`);
    }

  } catch (error) {
    console.error('❌ Something went wrong while processing files:', error.message);
  }
}

processFiles();
