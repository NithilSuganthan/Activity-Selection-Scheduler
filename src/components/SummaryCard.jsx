import React from 'react';

export default function SummaryCard({ results, hasScheduled }) {
  if (!hasScheduled || !results || results.length === 0) {
    return null;
  }

  const totalActivities = results.length;
  const selectedActivities = results.filter(r => r.selected).length;
  const rejectedActivities = results.filter(r => !r.selected).length;
  const efficiency = ((selectedActivities / totalActivities) * 100).toFixed(1);

  return (
    <div className="summary-section fade-in">
      <h2 className="section-title">Summary Statistics</h2>

      <div className="summary-cards">
        <div className="summary-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Activities</h3>
            <p className="stat-value">{totalActivities}</p>
          </div>
        </div>

        <div className="summary-card selected">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Selected</h3>
            <p className="stat-value">{selectedActivities}</p>
          </div>
        </div>

        <div className="summary-card rejected">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <h3>Rejected</h3>
            <p className="stat-value">{rejectedActivities}</p>
          </div>
        </div>

        <div className="summary-card efficiency">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>Efficiency</h3>
            <p className="stat-value">{efficiency}%</p>
          </div>
        </div>
      </div>

      <div className="algorithm-info">
        <p>
          <strong>Algorithm:</strong> Greedy Activity Selection
        </p>
        <p>
          <strong>Time Complexity:</strong> O(n log n) — due to sorting by finish time
        </p>
        <p>
          <strong>Space Complexity:</strong> O(n) — for storing results
        </p>
      </div>
    </div>
  );
}
