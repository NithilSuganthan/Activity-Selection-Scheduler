import React from 'react';

export default function ResultsTable({ results, hasScheduled }) {
  if (!hasScheduled) {
    return null;
  }

  if (!results || results.length === 0) {
    return (
      <div className="results-section">
        <h2 className="section-title">No Results</h2>
      </div>
    );
  }

  const selectedActivities = results.filter(r => r.selected);
  const rejectedActivities = results.filter(r => !r.selected);

  return (
    <div className="results-section fade-in">
      <h2 className="section-title">Optimized Schedule Results</h2>

      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Activity Name</th>
              <th>Start Time</th>
              <th>Finish Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map((activity, index) => (
              <tr
                key={activity.id}
                className={`result-row ${activity.selected ? 'selected' : 'rejected'}`}
              >
                <td>{index + 1}</td>
                <td>{activity.name}</td>
                <td>{activity.start}</td>
                <td>{activity.finish}</td>
                <td className="status-cell">
                  {activity.selected ? (
                    <span className="status-badge selected">✓ Selected</span>
                  ) : (
                    <span className="status-badge rejected">✗ Rejected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
