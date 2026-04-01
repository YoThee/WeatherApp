const Insights = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  // Find best day (highest temperature)
  const bestDay = forecast.reduce((best, day) =>
    day.temp > best.temp ? day : best
  );

  // Check for rain (using weather description – requires API data)
  // For simplicity we'll just use the best day insight
  // To add rain, you'd need to store weather conditions per day as well.

  const warnings = [];
  if (bestDay.temp > 35) warnings.push('🔥 Heat warning! Very hot day expected.');
  if (bestDay.temp < 5) warnings.push('❄️ Cold warning! Very cold day expected.');

  return (
    <div className="insights">
      <h3>✨ Activity Insight</h3>
      <p>
        Best day to go out: <strong>{bestDay.date}</strong> ({bestDay.temp.toFixed(1)} °C)
      </p>
      {warnings.length > 0 && (
        <div className="warnings">
          {warnings.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </div>
      )}
    </div>
  );
};

export default Insights;