# SETUP & INSTALLATION GUIDE

## Activity Selection Scheduler

---

## ✅ What You Need

- **Node.js** (v16 or higher) - Download from https://nodejs.org/
- **npm** (comes with Node.js)
- **Code Editor** (VS Code recommended) - https://code.visualstudio.com/

---

## 🚀 Quick Start (Already Set Up!)

### Server is Already Running!

The development server has been started and is ready to use.

**Open in Browser**: http://localhost:5173/

---

## 📋 What's Been Done

✅ Project scaffolded with Vite + React  
✅ All 8 React components created  
✅ Complete styling implemented  
✅ Algorithm logic coded  
✅ Dependencies installed  
✅ Development server running  
✅ Documentation complete

---

## 🎯 Your Next Steps

### 1. Open the Application

- Navigate to: **http://localhost:5173/** in your web browser
- The app will load with sample data already populated

### 2. Test the Features

- Try adding new activities
- Click "Schedule Activities" to run the algorithm
- View the results in the tables and timeline
- Click "Step-by-Step Mode" to see how it works

### 3. Explore the Code

- Open the project in VS Code: `File → Open Folder → d:\DAA Project`
- Components are in: `src/components/`
- Algorithm is in: `src/utils/scheduler.js`
- Styling is in: `src/App.css`

---

## 💻 Available Commands

### Development Mode (Currently Running)

```bash
npm run dev
```

- Starts development server at http://localhost:5173/
- Hot module replacement (changes update instantly)
- Currently running in terminal

### Build for Production

```bash
npm run build
```

- Creates optimized production build
- Output in `dist/` directory
- Minified and bundled

### Preview Production Build

```bash
npm run preview
```

- Previews the production build locally
- Run `npm run build` first

---

## 🔧 Project Structure

```
d:\DAA Project/
├── src/
│   ├── App.jsx                    # Main component
│   ├── App.css                    # All styling
│   ├── components/                # 8 React components
│   │   ├── Header.jsx
│   │   ├── ActivityForm.jsx
│   │   ├── ActivityTable.jsx
│   │   ├── ScheduleButton.jsx
│   │   ├── ResultsTable.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── Timeline.jsx
│   │   └── StepByStep.jsx
│   └── utils/
│       └── scheduler.js           # Algorithm logic
├── public/                        # Static assets
├── README.md                      # Full documentation
├── QUICKSTART.md                  # Quick start guide
├── PROJECT_SUMMARY.md             # Project overview
├── FILE_INDEX.md                  # File listing
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
└── index.html                     # HTML entry point
```

---

## 📖 Documentation Files (Read These!)

1. **README.md** - Comprehensive documentation

   - Feature descriptions
   - Algorithm explanation
   - Full usage guide
   - Browser compatibility

2. **QUICKSTART.md** - Quick reference

   - Step-by-step usage
   - Example walkthrough
   - FAQ & troubleshooting

3. **PROJECT_SUMMARY.md** - Project overview

   - Features implemented
   - Component structure
   - Testing guide

4. **FILE_INDEX.md** - Detailed file listing
   - Component descriptions
   - Code statistics
   - Dependencies

---

## 🎨 Understanding the UI

### Header

- Application title and subtitle
- Course information (21CSC204J)

### Input Section

- **Form**: Add activities (name, start time, finish time)
- **Table**: List of all entered activities
- **Buttons**: Schedule, Step-by-Step, Reset

### Results Section (After Running Algorithm)

- **Results Table**: All activities with selected/rejected status
- **Summary Cards**: Statistics (total, selected, rejected, efficiency)
- **Timeline**: Visual Gantt-style representation

---

## 📊 How the Algorithm Works

1. **Input**: List of activities with start/finish times
2. **Sort**: Sort activities by finish time (ascending)
3. **Select**: Greedily pick activities that don't overlap
4. **Output**: Maximum set of non-overlapping activities

**Example**:

```
Activities:
- Math: 1-3 ✅ (selected first)
- Physics: 2-5 ❌ (overlaps with Math)
- Chemistry: 4-7 ✅ (starts at 4 ≥ Math ends at 3)
- CS: 6-9 ❌ (overlaps with Chemistry)
- English: 8-11 ❌ (overlaps with Chemistry)
- History: 10-13 ✅ (starts at 10 ≥ Chemistry ends at 7)

Result: 3 activities selected (Math, Chemistry, History)
```

---

## ✨ Key Features to Try

1. **Add Activity**: Click form, enter details, click "Add Activity"
2. **View Timeline**: See visual representation after scheduling
3. **Step-by-Step**: Watch algorithm execute step-by-step
4. **Statistics**: See total, selected, rejected, and efficiency %
5. **Responsive**: Resize browser to see mobile layout

---

## 🧪 Testing the App

### Test 1: Basic Functionality

1. Page loads with sample data ✓
2. Activities display in table ✓
3. Click "Schedule Activities" ✓
4. Results appear below ✓

### Test 2: Adding Activities

1. Fill in form fields ✓
2. Click "Add Activity" ✓
3. Activity appears in table ✓
4. Results update ✓

### Test 3: Validation

1. Try to add without name → Error ✓
2. Try finish < start → Error ✓
3. Try non-numeric → Error ✓

### Test 4: Step-by-Step

1. Click "Step-by-Step Mode" ✓
2. Navigate through steps ✓
3. See decision logic ✓
4. View statistics ✓

---

## 🎯 Sample Data Included

Pre-loaded activities for testing:

- Math Class: 1-3
- Physics Lab: 2-5
- Chemistry: 4-7
- CS Lecture: 6-9
- English: 8-11
- History: 10-13

Expected result: 3-4 selected activities

---

## 🔍 Checking Everything Works

### Open Browser

- Go to: http://localhost:5173/
- Should see the Activity Selection Scheduler

### Check Terminal

- Dev server should show "ready in XXX ms"
- No red error messages

### Try an Action

- Click any button or enter data
- Should work smoothly without errors

---

## 📁 Where to Find Things

| What          | Where                    |
| ------------- | ------------------------ |
| Main app code | `src/App.jsx`            |
| Components    | `src/components/*.jsx`   |
| Algorithm     | `src/utils/scheduler.js` |
| Styling       | `src/App.css`            |
| Full docs     | `README.md`              |
| Quick guide   | `QUICKSTART.md`          |
| File list     | `FILE_INDEX.md`          |

---

## ⚙️ Customization Tips

### Change Colors

Edit `src/App.css` - Look for `:root` section with color variables

### Modify Sample Data

Edit `src/App.jsx` - Look for `SAMPLE_ACTIVITIES` array

### Add Features

Create new components in `src/components/` following existing patterns

### Update Styling

Modify CSS classes in `src/App.css` for global changes

---

## 🆘 Troubleshooting

### App not loading?

1. Verify dev server is running: `npm run dev`
2. Check URL: http://localhost:5173/
3. Hard refresh browser: Ctrl+Shift+R

### Styles not showing?

1. Hard refresh browser: Ctrl+Shift+R or Cmd+Shift+R
2. Check console for CSS errors: F12 → Console tab

### Buttons not working?

1. Check browser console for errors: F12
2. Verify you've entered valid data
3. Restart dev server if needed

### Port 5173 already in use?

1. Kill the process using port 5173
2. Or run on different port: `npm run dev -- --port 3000`

---

## 📱 Testing on Different Devices

### Desktop (1200px+)

- Full 2-column layouts
- Optimal viewing

### Tablet (768px-1199px)

- Adjusted grid layouts
- Touch-friendly buttons

### Mobile (< 768px)

- Single-column layouts
- Full-width inputs
- Stacked buttons

**Test**: Open DevTools (F12) → Toggle Device Toolbar to test!

---

## 🚀 Ready to Go!

✅ Project is set up  
✅ Server is running  
✅ App is ready to use  
✅ All features are working  
✅ Documentation is complete

---

## 📞 Quick Reference

| Need             | Action                      |
| ---------------- | --------------------------- |
| Start app        | Open http://localhost:5173/ |
| Stop server      | Press Ctrl+C in terminal    |
| Restart server   | `npm run dev`               |
| Rebuild CSS      | Save any `.css` file (HMR)  |
| Rebuild JS       | Save any `.jsx` file (HMR)  |
| Production build | `npm run build`             |
| Read docs        | Open README.md              |
| Quick start      | Open QUICKSTART.md          |

---

## ✅ Verification Checklist

- [ ] Node.js installed (`node --version`)
- [ ] Project folder is d:\DAA Project
- [ ] Dev server running (visible in terminal)
- [ ] Can open http://localhost:5173/
- [ ] Sample data loads
- [ ] Can add activities
- [ ] Can run algorithm
- [ ] Can see results
- [ ] Step-by-step mode works
- [ ] Responsive on mobile

---

## 🎓 Learning Resources

**React Concepts Used**:

- Functional Components
- React Hooks (useState)
- Event Handlers
- Conditional Rendering
- Component Composition
- Props Drilling
- State Management

**Algorithm Topics**:

- Greedy Algorithm
- Time Complexity Analysis O(n log n)
- Sorting Algorithm
- Activity Selection Problem

---

## 🎉 You're All Set!

The Activity Selection Scheduler is ready to use!

1. Open http://localhost:5173/ in your browser
2. Explore all the features
3. Try different activities
4. Learn about the greedy algorithm
5. Enjoy! 🚀

---

**For more details, see README.md or QUICKSTART.md**

_Happy Scheduling! 🎯📊_
