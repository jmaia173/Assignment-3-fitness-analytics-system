const { healthMetricsCounter } = require('../healthReader.js');


describe('Health Metrics Counter', () => {
  let logSpy;
  let errorSpy;

  beforeAll(() => {
    // Silence console output
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterAll(() => {
    logSpy.mockRestore();
    errorSpy.mockRestore();
  });

  test('reads valid JSON file and returns correct count', async () => {
    const result = await healthMetricsCounter('./data/health-metrics.json');
    expect(result).toBe(8); // adjust if your JSON changes
    expect(logSpy).toHaveBeenCalledWith('Total health entries: 8');
  });

  test('throws error when JSON file is missing', async () => {
    await expect(healthMetricsCounter('./data/missing.json')).rejects.toThrow();
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Error reading health data'));
  });

  test('returns a number', async () => {
    const result = await healthMetricsCounter('./data/health-metrics.json');
    expect(typeof result).toBe('number');
  });
});
