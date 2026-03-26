import { useEffect, useState } from "react";
import GoalForm from "./GoalForm";
import GoalCard from "./GoalCard";

function GoalList() {
  const [goals, setGoals] = useState([]);

  // Fetch all goals
  const fetchGoals = async () => {
    try {
      const res = await fetch("http://127.0.0.1:3000/api/goals");

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setGoals(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  // ✅ ADD GOAL instantly (no reload)
  const addGoal = (newGoal) => {
    setGoals((prev) => [newGoal, ...prev]); // new goal on top
  };

  // ✅ DELETE GOAL instantly
  const deleteGoal = async (id) => {
    try {
      await fetch(`http://127.0.0.1:3000/api/goals/${id}`, {
        method: "DELETE",
      });

      setGoals((prev) => prev.filter((goal) => goal.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="container">
      {/* ✅ pass addGoal instead of fetchGoals */}
      <GoalForm onAdd={addGoal} />

      {goals.length === 0 ? (
        <p className="empty">🚀 No goals yet... start your mission!</p>
      ) : (
        <div className="grid">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onDelete={deleteGoal} // ✅ pass delete function
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default GoalList;