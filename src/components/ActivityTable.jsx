import React from 'react';

export default function ActivityTable({ activities, onDeleteActivity }) {
  if (activities.length === 0) {
    return (
      <div className="activity-section">
        <h2 className="section-title">Added Activities</h2>
        <div className="empty-state">
          <p>No activities added yet. Add activities using the form above.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="activity-section">
      <div className="section-header">
        <h2 className="section-title">Added Activities</h2>
        <span className="count-badge">{activities.length} activities</span>
      </div>

      <div className="table-wrapper">
        <table className="activity-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Activity Name</th>
              <th>Start Time</th>
              <th>Finish Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity, index) => (
              <tr key={activity.id} className="activity-row">
                <td>{index + 1}</td>
                <td>{activity.name}</td>
                <td>{activity.start}</td>
                <td>{activity.finish}</td>
                <td>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => onDeleteActivity(activity.id)}
                    title="Delete this activity"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
