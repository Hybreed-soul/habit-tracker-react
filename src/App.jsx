import "./App.css";
import { useState, useEffect } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitsList";

export default function App() {
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");

    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  function addHabit(habitName) {
    const newHabit = {
      id: Date.now(),
      name: habitName,
    };
    setHabits([...habits, newHabit]);
  }
  function deleteHabit(id) {
    const updatedHabits = habits.filter((habit) => {
      return habit.id !== id;
    });
    setHabits(updatedHabits);
  }

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  return (
    <div className="container">
      <h1>Habit Tracker</h1>
      <HabitForm addHabit={addHabit} />
      <p className="total">Total Habits: {habits.length}</p>
      <HabitList habits={habits} deleteHabit={deleteHabit} />
    </div>
  );
}
