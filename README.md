# Activity Selection Scheduler

A React.js single-page application that implements the **Greedy Activity Selection Algorithm** for the **21CSC204J Design & Analysis of Algorithms** course project.

## Project Overview

This application schedules the maximum number of non-overlapping activities (simulating real-time classroom/lab scheduling) using the Greedy Algorithm approach. The algorithm sorts activities by finish time and greedily selects activities that don't overlap with previously selected ones.

### Key Features

- ✅ **Maximum Activity Selection**: Uses the greedy algorithm to select the maximum non-overlapping activities
- 🔢 **Time Complexity**: O(n log n) - dominated by the sorting step
- 📊 **Visual Timeline**: Interactive Gantt-style timeline showing selected activities
- 🎯 **Step-by-Step Mode**: Walk through the algorithm execution step-by-step
- 📋 **Real-time Validation**: Inline validation for activity inputs
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Professional UI**: Clean academic/professional theme with dark navy and accent blue colors

## Technology Stack

- **React.js** - Frontend framework with functional components and hooks
- **Vite** - Next-generation build tool for fast development
- **Plain CSS** - Custom styling with CSS Grid, Flexbox, and animations
- **JavaScript ES6+** - Modern JavaScript syntax

## Project Structure

```
src/
├── App.jsx                    # Main application component
├── App.css                    # Global styles and theme
├── components/
│   ├── Header.jsx             # App header with title and subtitle
│   ├── ActivityForm.jsx       # Form to add new activities
│   ├── ActivityTable.jsx      # Display list of entered activities
│   ├── ScheduleButton.jsx     # Schedule and step-by-step buttons
│   ├── ResultsTable.jsx       # Display results with selected/rejected status
│   ├── SummaryCard.jsx        # Statistics cards (total, selected, rejected, efficiency)
│   ├── Timeline.jsx           # Visual Gantt-style timeline
│   └── StepByStep.jsx         # Modal for step-by-step algorithm execution
└── utils/
    └── scheduler.js           # Greedy algorithm implementation
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**:

   ```bash
   cd "d:\DAA Project"
   ```

2. **Install dependencies** (if not already done):

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - Navigate to `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Usage Guide

### 1. Adding Activities

1. Enter an **Activity Name** (e.g., "Math Class")
2. Enter the **Start Time** (as a number)
3. Enter the **Finish Time** (must be greater than start time)
4. Click **"Add Activity"** button

### 2. Viewing Activities

- All added activities are displayed in a table below the form
- Each activity shows: #, Name, Start Time, Finish Time, and a Delete button
- The total count of activities is displayed in the header

### 3. Running the Algorithm

Click **"Schedule Activities"** to run the greedy algorithm. The application will:

- Sort activities by finish time
- Select maximum non-overlapping activities
- Display results in a table with green (selected) and red (rejected) highlighting
- Show summary statistics
- Display a visual timeline of selected activities

### 4. Step-by-Step Mode

Click **"Step-by-Step Mode"** to walk through the algorithm:

- Navigate using Previous/Next buttons
- Click on any step indicator to jump to that step
- View the decision logic for each activity
- See selected activities accumulate as you progress

### 5. Reset

Click **"Reset All"** to clear all activities and return to the sample data.

## Algorithm Details

### Greedy Activity Selection Algorithm

```javascript
function activitySelection(activities) {
  // Sort by finish time ascending
  const sorted = [...activities].sort((a, b) => a.finish - b.finish);

  const result = [];
  let lastFinish = -Infinity;

  for (let activity of sorted) {
    if (activity.start >= lastFinish) {
      result.push({ ...activity, selected: true });
      lastFinish = activity.finish;
    } else {
      result.push({ ...activity, selected: false });
    }
  }
  return result;
}
```

### How It Works

1. **Sort by finish time**: Activities are sorted in ascending order by finish time
2. **Greedy selection**: For each activity, check if it starts at or after the last selected activity's finish time
3. **Optimal result**: This greedy approach guarantees the maximum number of non-overlapping activities

### Time & Space Complexity

- **Time Complexity**: O(n log n)
  - Sorting: O(n log n)
  - Iteration: O(n)
  - Overall: O(n log n)
- **Space Complexity**: O(n) - for storing the results

## Sample Data

The application comes pre-loaded with sample data:

| Activity    | Start | Finish |
| ----------- | ----- | ------ |
| Math Class  | 1     | 3      |
| Physics Lab | 2     | 5      |
| Chemistry   | 4     | 7      |
| CS Lecture  | 6     | 9      |
| English     | 8     | 11     |
| History     | 10    | 13     |

**Expected Result**: 4 activities selected (Math Class, Chemistry, CS Lecture, History)

## UI/Design Features

### Color Theme

- **Primary Dark**: #1F3864 (Header background)
- **Accent Blue**: #2E75B6 (Buttons, accents)
- **Success Green**: #27ae60 (Selected activities)
- **Danger Red**: #e74c3c (Rejected activities)
- **Light Gray**: #f8f9fa (Backgrounds)
- **White**: #ffffff (Cards)

### Responsive Design

- Desktop (1200px+): Full layout
- Tablet (768px): Adjusted grid layouts
- Mobile (480px): Single-column layouts

### Animations

- Fade-in effects for results
- Slide-up animations for sections
- Smooth transitions on hover
- Modal animations

## Features Breakdown

### Input Section

- ✅ Activity form with validation
- ✅ Real-time activity table
- ✅ Activity count display
- ✅ Delete individual activities
- ✅ Input error highlighting

### Results Section

- ✅ Results table with selected/rejected status
- ✅ Color-coded rows (green/red)
- ✅ Summary statistics cards
- ✅ Efficiency percentage
- ✅ Algorithm complexity information
- ✅ Visual timeline with activity blocks
- ✅ Timeline legend with colors

### Step-by-Step Mode

- ✅ Modal interface with step tracking
- ✅ Activity decision logic explanation
- ✅ Running statistics update
- ✅ Selected activities list
- ✅ Step indicators with jump-to functionality
- ✅ Previous/Next navigation

## Validation

- Activity name cannot be empty
- Start and finish times are required
- Finish time must be greater than start time
- Times must be valid numbers
- Errors are displayed inline in red

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Project Status

✅ **Complete** - All required features implemented:

- ✅ Activity input form with validation
- ✅ Activity table with delete functionality
- ✅ Greedy algorithm implementation
- ✅ Results table with status indicators
- ✅ Summary statistics cards
- ✅ Visual timeline
- ✅ Step-by-step execution mode
- ✅ Responsive design
- ✅ Professional UI/UX

## Future Enhancements

Possible improvements:

- CSV export functionality
- Import activities from CSV
- Dark mode theme toggle
- Activity history/undo functionality
- Custom time range visualization
- Activity conflict detection visualization
- Performance benchmarking

## Development Notes

### HMR (Hot Module Replacement)

Vite provides fast HMR - changes to components are reflected instantly in the browser without full page refresh.

### Component Architecture

- Functional components with React Hooks
- Lifting state to App.jsx for central management
- Separation of concerns (UI, logic, styling)
- Pure functions for algorithm logic

### Styling Approach

- Global CSS with CSS custom properties (variables)
- Mobile-first responsive design
- CSS Grid and Flexbox for layout
- CSS animations for smooth transitions

## License

This project is created for educational purposes as part of the 21CSC204J course.

## Author

Created for Design & Analysis of Algorithms course project.

---

**Happy Scheduling! 🎯📊**
