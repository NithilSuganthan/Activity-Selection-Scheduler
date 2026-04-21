## Quick Start Guide - Activity Selection Scheduler

### 🚀 Start the Application

The development server is already running!

Open your browser and navigate to: **http://localhost:5173/**

---

## 📖 How to Use (Step by Step)

### 1️⃣ View Sample Data

- The app loads with 6 sample activities pre-populated
- You can see them in the "Added Activities" table

### 2️⃣ Add a New Activity

1. Enter Activity Name (e.g., "Lab Session")
2. Enter Start Time (e.g., 14)
3. Enter Finish Time (e.g., 16)
4. Click **"Add Activity"** button

- Activity appears in the table below

### 3️⃣ Run the Algorithm

Click **"Schedule Activities"** button

- The algorithm processes activities
- Results appear below with:
  - Results table (green = selected, red = rejected)
  - Summary statistics cards
  - Visual timeline

### 4️⃣ View Results

**Results Table**: Shows all activities with their status

- ✅ Selected: Green rows (no conflicts)
- ❌ Rejected: Red rows (overlaps)

**Summary Cards**:

- 📊 Total Activities
- ✅ Selected Count
- ❌ Rejected Count
- ⚡ Efficiency %

**Timeline**:

- Visual representation of selected activities
- Colored blocks for each activity
- Legend showing activity names and times

### 5️⃣ Step-by-Step Mode (Optional)

Click **"Step-by-Step Mode"** to:

- Walk through algorithm execution
- See decision logic for each activity
- Use Previous/Next to navigate
- Click step numbers to jump

### 6️⃣ Reset Everything

Click **"Reset All"** to:

- Clear all added activities
- Return to sample data
- Clear all results

---

## 🎯 Example Walkthrough

**Sample Data**:

- Math Class: 1-3
- Physics Lab: 2-5
- Chemistry: 4-7
- CS Lecture: 6-9
- English: 8-11
- History: 10-13

**Algorithm Process**:

1. Sort by finish time (already sorted above)
2. Select Math Class (1-3) ✅
3. Skip Physics Lab (overlaps with Math)
4. Select Chemistry (4-7) ✅ (starts at 4 ≥ Math finishes at 3)
5. Skip CS Lecture (starts at 6 < Chemistry finishes at 7)
6. Select History (10-13) ✅ (starts at 10 ≥ Chemistry finishes at 7)

**Result**: 3-4 activities selected (depending on step-by-step timing)

---

## ✅ Validation Rules

The app validates inputs:

- ❌ Activity name cannot be empty
- ❌ Start and finish times are required
- ❌ Finish time must be > start time
- ❌ Times must be numbers

**Error messages** appear in red below the form if validation fails.

---

## 🎨 What to Expect

### UI Design

- Dark navy header (#1F3864)
- Accent blue buttons (#2E75B6)
- White content cards
- Green for selected activities
- Red for rejected activities
- Smooth animations

### Responsive

- Works on desktop (1200px+)
- Works on tablet (768px)
- Works on mobile (480px)
- Try resizing your browser!

---

## 🧮 Algorithm Info

**What It Does**:

- Finds the maximum number of non-overlapping activities
- Uses a greedy approach (always pick the earliest finishing activity)

**Time Complexity**: O(n log n)

- Sorting takes: O(n log n)
- Iteration takes: O(n)
- Total: O(n log n)

**Space Complexity**: O(n)

- For storing results

---

## 📋 Features

### Main Features

✅ Add/delete activities  
✅ Input validation  
✅ Run algorithm  
✅ View results table  
✅ See summary statistics  
✅ Visual timeline

### Bonus Features

✅ Step-by-step mode  
✅ Algorithm complexity display  
✅ Responsive design  
✅ Professional UI/UX

---

## 💡 Tips & Tricks

1. **Try different time ranges**: Use 0-100 instead of 1-13
2. **Add overlapping activities**: See how the algorithm handles them
3. **Use step-by-step mode**: Great for learning how the algorithm works
4. **Watch the timeline**: Visual representation helps understand selections
5. **Check efficiency %**: Shows how many activities were selected

---

## 🔧 Developer Info

**Project Structure**:

```
src/
├── App.jsx              (Main component)
├── components/          (8 reusable components)
├── utils/scheduler.js   (Algorithm logic)
└── App.css             (All styling)
```

**Technologies**:

- React.js (functional components)
- Vite (build tool)
- Plain CSS (no frameworks)
- JavaScript ES6+

---

## ❓ FAQ

**Q: Why does the algorithm select certain activities?**  
A: It sorts by finish time, then greedily picks activities that don't overlap with the last selected activity.

**Q: Can I edit activities after adding them?**  
A: Delete the activity and add it again with new values.

**Q: What if I have only 1 activity?**  
A: It will be selected (no conflicts possible).

**Q: Is there a maximum number of activities?**  
A: No limit in the code, but UI may need scrolling with very large numbers.

**Q: Can I close step-by-step mode without finishing?**  
A: Click the X button in the modal, results will still display.

---

## 🆘 Troubleshooting

**App not loading?**

- Check if dev server is running: `npm run dev`
- Navigate to http://localhost:5173/

**Styles not showing?**

- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

**Algorithm not working?**

- Ensure finish time > start time
- Check browser console for errors

---

## 📞 Support

For issues or questions:

1. Check the README.md for detailed documentation
2. Review the algorithm logic in src/utils/scheduler.js
3. Examine component code in src/components/

---

**Ready to schedule activities? Let's go! 🚀**
