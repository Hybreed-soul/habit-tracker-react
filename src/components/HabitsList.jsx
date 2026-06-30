export default function HabitList({ habits, deleteHabit }) {
  return (
    <div>
      <h3>Your Habits</h3>
      {habits.length === 0 && (
        <p className="empty">No habits yet. Add your first habit.</p>
      )}

      {habits.map((habit) => (
        <div className="habit" key={habit.id}>
          <p>{habit.name}</p>

          <button onClick={() => deleteHabit(habit.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
