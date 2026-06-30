import { useState } from "react";

export default function HabitForm({ addHabit }) {
  const [habit, setHabit] = useState("");

  function handleAddHabit() {
    if (!habit.trim()) return;
    addHabit(habit);
    setHabit("");
  }

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Enter habit"
        value={habit}
        onChange={(event) => setHabit(event.target.value)}
      />

      <button onClick={handleAddHabit}>Add Habit</button>
    </div>
  );
}
