const { workoutCalculator } = require('../workoutReader.js');

describe('Workout Calculator', () => {
  let logSpy;
  let errorSpy;

  beforeAll(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterAll(() => {
    logSpy.mockRestore();
    errorSpy.mockRestore();
  });

  test('reads valid CSV file and returns correct totals', async () => {
    const result = await workoutCalculator('./data/workouts.csv');

    expect(result.totalWorkouts).toBe(10);
    expect(result.totalMinutes).toBe(330);

    expect(logSpy).toHaveBeenCalledWith('Total workouts: 10');
    expect(logSpy).toHaveBeenCalledWith('Total minutes: 330');
  });

  test('throws error when CSV file is missing', async () => {
    await expect(
      workoutCalculator('./data/missing.csv')
    ).rejects.toThrow();

    expect(errorSpy).toHaveBeenCalledWith(
      expect.stringContaining('Error reading workout file')
    );
  });

  test('returns correct data structure', async () => {
    const result = await workoutCalculator('./data/workouts.csv');

    expect(result).toHaveProperty('totalWorkouts');
    expect(result).toHaveProperty('totalMinutes');
  });
});
