const fs = require('fs').promises;

async function workoutCalculator(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf-8');

    // split CSV lines
    const lines = data.trim().split('\n');

    // remove header row
    const rows = lines.slice(1);

    let totalWorkouts = 0;
    let totalMinutes = 0;

    for (const row of rows) {
      const cols = row.split(',');

      // assumes minutes column exists
      const minutes = Number(cols[2]);

      totalWorkouts++;
      totalMinutes += minutes;
    }

    console.log(`Total workouts: ${totalWorkouts}`);
    console.log(`Total minutes: ${totalMinutes}`);

    // IMPORTANT: return object for tests
    return { totalWorkouts, totalMinutes };
  } catch (err) {
    console.error(`Error reading workout file: ${err.message}`);
    throw err;
  }
}

module.exports = { workoutCalculator };
