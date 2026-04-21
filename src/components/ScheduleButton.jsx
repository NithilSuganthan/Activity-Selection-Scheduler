import React from 'react';

export default function ScheduleButton({
  activities,
  onSchedule,
  onStepByStep,
  isProcessing,
  canSchedule
}) {
  return (
    <div className="button-group">
      <button
        className="btn btn-success btn-large"
        onClick={onSchedule}
        disabled={!canSchedule || isProcessing}
        title={canSchedule ? 'Run the algorithm' : 'Add activities first'}
      >
        {isProcessing ? 'Processing...' : 'Schedule Activities'}
      </button>

      <button
        className="btn btn-info btn-large"
        onClick={onStepByStep}
        disabled={!canSchedule || isProcessing}
        title={canSchedule ? 'View step-by-step execution' : 'Add activities first'}
      >
        Step-by-Step Mode
      </button>
    </div>
  );
}
