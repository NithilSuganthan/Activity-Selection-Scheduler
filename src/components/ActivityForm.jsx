import React, { useState } from 'react';

export default function ActivityForm({ onAddActivity, validationError }) {
  const [name, setName] = useState('');
  const [start, setStart] = useState('');
  const [finish, setFinish] = useState('');
  const [formError, setFormError] = useState('');

  const handleAddActivity = (e) => {
    e.preventDefault();
    
    // Reset form error
    setFormError('');

    // Validation
    if (!name.trim()) {
      setFormError('Activity name is required');
      return;
    }

    if (start === '' || finish === '') {
      setFormError('Both start and finish times are required');
      return;
    }

    const startNum = Number(start);
    const finishNum = Number(finish);

    if (isNaN(startNum) || isNaN(finishNum)) {
      setFormError('Times must be numbers');
      return;
    }

    if (finishNum <= startNum) {
      setFormError('Finish time must be greater than start time');
      return;
    }

    // Add activity
    onAddActivity({
      id: Date.now(),
      name: name.trim(),
      start: startNum,
      finish: finishNum
    });

    // Reset form
    setName('');
    setStart('');
    setFinish('');
  };

  return (
    <div className="form-container">
      <form onSubmit={handleAddActivity} className="activity-form">
        <div className="form-group">
          <label htmlFor="activity-name">Activity Name</label>
          <input
            id="activity-name"
            type="text"
            placeholder="e.g., Math Class"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="start-time">Start Time</label>
            <input
              id="start-time"
              type="number"
              placeholder="e.g., 9"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="form-input"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="finish-time">Finish Time</label>
            <input
              id="finish-time"
              type="number"
              placeholder="e.g., 11"
              value={finish}
              onChange={(e) => setFinish(e.target.value)}
              className="form-input"
              min="0"
            />
          </div>
        </div>

        {formError && <div className="form-error">{formError}</div>}

        <button type="submit" className="btn btn-primary">
          Add Activity
        </button>
      </form>
    </div>
  );
}
