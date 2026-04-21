/**
 * Greedy Activity Selection Algorithm
 * Time Complexity: O(n log n) - due to sorting
 * Space Complexity: O(n)
 */

export function activitySelection(activities) {
  // Sort by finish time in ascending order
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

/**
 * Get step-by-step algorithm execution
 * Returns array of steps showing the algorithm's process
 */
export function activitySelectionSteps(activities) {
  const sorted = [...activities].sort((a, b) => a.finish - b.finish);
  const steps = [];
  const result = [];
  let lastFinish = -Infinity;

  for (let i = 0; i < sorted.length; i++) {
    const activity = sorted[i];
    const isSelected = activity.start >= lastFinish;

    if (isSelected) {
      result.push({ ...activity, selected: true });
      lastFinish = activity.finish;
    } else {
      result.push({ ...activity, selected: false });
    }

    steps.push({
      stepNumber: i + 1,
      currentActivity: activity,
      isSelected,
      reason: isSelected
        ? `Start time (${activity.start}) >= Last finish (${lastFinish === -Infinity ? 'None' : lastFinish})`
        : `Start time (${activity.start}) < Last finish (${lastFinish})`,
      selectedActivities: result.filter(a => a.selected).length,
      processedActivities: result
    });
  }

  return steps;
}
