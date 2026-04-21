import React, { useState } from 'react';

export default function StepByStep({ steps, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);

  if (!steps || steps.length === 0) {
    return null;
  }

  const step = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  const goToNextStep = () => {
    if (!isLastStep) setCurrentStep(currentStep + 1);
  };

  const goToPreviousStep = () => {
    if (!isFirstStep) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="step-by-step-overlay">
      <div className="step-by-step-modal fade-in">
        <div className="modal-header">
          <h2>Step-by-Step Algorithm Execution</h2>
          <button
            className="btn-close"
            onClick={onClose}
            title="Close step-by-step mode"
          >
            ×
          </button>
        </div>

        <div className="modal-content">
          <div className="step-info">
            <div className="step-counter">
              Step {step.stepNumber} of {steps.length}
            </div>

            <div className="step-details">
              <h3>Current Activity Being Processed</h3>
              <div className="activity-info">
                <p>
                  <strong>Activity:</strong> {step.currentActivity.name}
                </p>
                <p>
                  <strong>Time Range:</strong> {step.currentActivity.start} - {step.currentActivity.finish}
                </p>
              </div>

              <h3>Decision</h3>
              <div
                className={`decision ${step.isSelected ? 'selected' : 'rejected'}`}
              >
                {step.isSelected ? (
                  <span>✓ SELECTED</span>
                ) : (
                  <span>✗ REJECTED</span>
                )}
              </div>

              <h3>Reason</h3>
              <p className="reason">{step.reason}</p>

              <h3>Statistics After This Step</h3>
              <div className="step-stats">
                <p>
                  <strong>Selected Activities:</strong> {step.selectedActivities}
                </p>
                <p>
                  <strong>Activities Processed:</strong> {step.stepNumber}
                </p>
              </div>

              <h3>Selected Activities So Far</h3>
              <div className="processed-activities">
                {step.processedActivities
                  .filter(a => a.selected)
                  .map((a, idx) => (
                    <span key={a.id} className="activity-badge">
                      {a.name} ({a.start}-{a.finish})
                    </span>
                  ))}
                {step.processedActivities.filter(a => a.selected).length === 0 && (
                  <p className="no-activities">None yet</p>
                )}
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button
              className="btn btn-secondary"
              onClick={goToPreviousStep}
              disabled={isFirstStep}
            >
              ← Previous
            </button>

            <div className="step-indicators">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`indicator ${
                    idx === currentStep ? 'active' : idx < currentStep ? 'completed' : ''
                  }`}
                  onClick={() => setCurrentStep(idx)}
                  title={`Jump to step ${idx + 1}`}
                >
                  {idx + 1}
                </div>
              ))}
            </div>

            <button
              className="btn btn-secondary"
              onClick={goToNextStep}
              disabled={isLastStep}
            >
              Next →
            </button>
          </div>

          <div className="modal-footer">
            {isLastStep && (
              <div className="completion-message">
                ✓ Algorithm complete! {step.selectedActivities} activities selected.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
