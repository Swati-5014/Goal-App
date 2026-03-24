import { useEffect, useState } from "react";
import GoalForm from "./GoalForm";
import GoalCard from "./GoalCard";

function GoalList() {
  const [goals, setGoals] = useState([]);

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

  return (
    <div className="container">
      <GoalForm onAdd={fetchGoals} />

      {goals.length === 0 ? (
        <p className="empty">🚀 No goals yet... start your mission!</p>
      ) : (
        <div className="grid">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onDelete={fetchGoals} />
          ))}
        </div>
      )}
    </div>
  );
}

export default GoalList;