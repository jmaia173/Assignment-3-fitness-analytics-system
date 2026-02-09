const { healthMetricsCounter } = require('../healthReader');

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

  test('counts total health entries correctly', async () => {
    const total = await healthMetricsCounter('./data/health.json');
    expect(total).toBe(8);
    expect(logSpy).toHaveBeenCalledWith('Total health entries: 8');
  });

  test('throws error for missing file', async () => {
    await expect(healthMetricsCounter('./data/missing.json')).rejects.toThrow();
    expect(errorSpy).toHaveBeenCalledWith(
      expect.stringContaining('Error reading health data')
    );
  });
});
