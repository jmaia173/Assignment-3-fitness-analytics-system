const fs = require('fs').promises;

async function healthMetricsCounter(filePath) {
  try {
    // read file
    const data = await fs.readFile(filePath, 'utf-8');

    // parse JSON
    const json = JSON.parse(data);

    // count entries
    const total = json.length;

    console.log(`Total health entries: ${total}`);

    

    // IMPORTANT: return value for tests
    return total;
  } catch (err) {
    console.error(`Error reading health data: ${err.message}`);
    throw err;
  }
}

module.exports = { healthMetricsCounter };
