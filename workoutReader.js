const { workoutCalculator } = require('../workoutReader');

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

  test('calculates total workouts and minutes', async () => {
    const result = await workoutCalculator('./data/workouts.csv');
    expect(result).toEqual({ totalWorkouts: 10, totalMinutes: 330 });
    expect(logSpy).toHaveBeenCalledWith('Total workouts: 10');
    expect(logSpy).toHaveBeenCalledWith('Total minutes: 330');
  });

  test('throws error for missing file', async () => {
    await expect(workoutCalculator('./data/missing.csv')).rejects.toThrow();
    expect(errorSpy).toHaveBeenCalledWith(
      expect.stringContaining('Error reading workout file')
    );
  });
});
