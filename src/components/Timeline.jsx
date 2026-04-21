import React from 'react';

export default function Timeline({ results, hasScheduled }) {
  if (!hasScheduled || !results || results.length === 0) {
    return null;
  }

  const selectedActivities = results.filter(r => r.selected);

  if (selectedActivities.length === 0) {
    return null;
  }

  // Get the range for the timeline
  const allActivities = results;
  const minTime = Math.min(...allActivities.map(a => a.start));
  const maxTime = Math.max(...allActivities.map(a => a.finish));
  const timeRange = maxTime - minTime;

  // Color palette for timeline
  const colors = [
    '#3498db',
    '#e74c3c',
    '#2ecc71',
    '#f39c12',
    '#9b59b6',
    '#1abc9c',
    '#34495e',
    '#e67e22',
    '#c0392b',
    '#27ae60'
  ];

  return (
    <div className="timeline-section fade-in">
      <h2 className="section-title">Activity Timeline</h2>

      <div className="timeline-container">
        <div className="timeline-track">
          {/* Background grid lines */}
          <div className="timeline-grid">
            {Array.from({ length: Math.ceil(timeRange) + 1 }).map((_, i) => (
              <div key={`line-${i}`} className="timeline-gridline">
                <span className="timeline-label">{minTime + i}</span>
              </div>
            ))}
          </div>

          {/* Activity blocks */}
          <div className="timeline-activities">
            {selectedActivities.map((activity, index) => {
              const left = ((activity.start - minTime) / timeRange) * 100;
              const width = ((activity.finish - activity.start) / timeRange) * 100;
              const bgColor = colors[index % colors.length];

              return (
                <div
                  key={activity.id}
                  className="timeline-activity"
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    backgroundColor: bgColor
                  }}
                  title={`${activity.name}: ${activity.start}-${activity.finish}`}
                >
                  <span className="activity-label">{activity.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="timeline-legend">
        <p className="legend-title">Selected Activities ({selectedActivities.length}):</p>
        <div className="legend-items">
          {selectedActivities.map((activity, index) => (
            <div key={activity.id} className="legend-item">
              <div
                className="legend-color"
                style={{ backgroundColor: colors[index % colors.length] }}
              ></div>
              <span>
                {activity.name} ({activity.start}-{activity.finish})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
