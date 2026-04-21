import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ActivityForm from './components/ActivityForm';
import ActivityTable from './components/ActivityTable';
import ScheduleButton from './components/ScheduleButton';
import ResultsTable from './components/ResultsTable';
import SummaryCard from './components/SummaryCard';
import Timeline from './components/Timeline';
import StepByStep from './components/StepByStep';
import { activitySelection, activitySelectionSteps } from './utils/scheduler';

// Sample data for demo
const SAMPLE_ACTIVITIES = [
  { id: 1, name: 'Math Class', start: 1, finish: 3 },
  { id: 2, name: 'Physics Lab', start: 2, finish: 5 },
  { id: 3, name: 'Chemistry', start: 4, finish: 7 },
  { id: 4, name: 'CS Lecture', start: 6, finish: 9 },
  { id: 5, name: 'English', start: 8, finish: 11 },
  { id: 6, name: 'History', start: 10, finish: 13 }
];

function App() {
  const [activities, setActivities] = useState(SAMPLE_ACTIVITIES);
  const [results, setResults] = useState(null);
  const [hasScheduled, setHasScheduled] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepByStepMode, setStepByStepMode] = useState(false);
  const [stepByStepSteps, setStepByStepSteps] = useState([]);

  const handleAddActivity = (newActivity) => {
    setActivities([...activities, newActivity]);
    // Clear results when new activity is added
    setResults(null);
    setHasScheduled(false);
  };

  const handleDeleteActivity = (id) => {
    setActivities(activities.filter(a => a.id !== id));
    // Clear results when activity is deleted
    setResults(null);
    setHasScheduled(false);
  };

  const handleSchedule = () => {
    setIsProcessing(true);
    // Simulate processing delay for better UX
    setTimeout(() => {
      const scheduledActivities = activitySelection(activities);
      setResults(scheduledActivities);
      setHasScheduled(true);
      setIsProcessing(false);
      // Scroll to results
      setTimeout(() => {
        document.querySelector('.results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 500);
  };

  const handleStepByStep = () => {
    const steps = activitySelectionSteps(activities);
    setStepByStepSteps(steps);
    setStepByStepMode(true);
  };

  const handleCloseStepByStep = () => {
    setStepByStepMode(false);
    // Show results after step-by-step
    const scheduledActivities = activitySelection(activities);
    setResults(scheduledActivities);
    setHasScheduled(true);
  };

  const handleReset = () => {
    setActivities(SAMPLE_ACTIVITIES);
    setResults(null);
    setHasScheduled(false);
    setStepByStepMode(false);
    setStepByStepSteps([]);
  };

  const canSchedule = activities.length > 0;

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          {/* Input Section */}
          <section className="input-section">
            <ActivityForm onAddActivity={handleAddActivity} />
            <ActivityTable
              activities={activities}
              onDeleteActivity={handleDeleteActivity}
            />

            <div className="action-buttons">
              <ScheduleButton
                activities={activities}
                onSchedule={handleSchedule}
                onStepByStep={handleStepByStep}
                isProcessing={isProcessing}
                canSchedule={canSchedule}
              />
              <button
                className="btn btn-secondary btn-large"
                onClick={handleReset}
              >
                Reset All
              </button>
            </div>
          </section>

          {/* Results Section */}
          {hasScheduled && (
            <section className="results-section">
              <ResultsTable results={results} hasScheduled={hasScheduled} />
              <SummaryCard results={results} hasScheduled={hasScheduled} />
              <Timeline results={results} hasScheduled={hasScheduled} />
            </section>
          )}
        </div>
      </main>

      {/* Step-by-Step Modal */}
      {stepByStepMode && (
        <StepByStep
          steps={stepByStepSteps}
          onClose={handleCloseStepByStep}
        />
      )}

      <footer className="footer">
        <p>21CSC204J Design & Analysis of Algorithms | Greedy Algorithm Activity Selection</p>
        <p>Built with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
