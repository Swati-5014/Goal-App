import { useEffect, useState } from "react";

function GoalCard({ goal, onDelete }) {
  const [timeLeft, setTimeLeft] = useState(goal.seconds || 60);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });

      setProgress((prev) => (prev < 100 ? prev + 2 : 100));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleDelete = async () => {
    await fetch(`http://127.0.0.1:3000/api/goals/${goal.id}`, {
      method: "DELETE",
    });
    onDelete();
  };

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const stroke = circumference - (progress / 100) * circumference;

  return (
    <div className="card neon-card">
      <h3>{goal.title}</h3>
      <p>{goal.description}</p>

      <div className="progress-container">
        <svg width="100" height="100">
          <circle cx="50" cy="50" r={radius} stroke="#222" strokeWidth="8" fill="none" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={stroke}
            strokeLinecap="round"
          />

          <defs>
            <linearGradient id="gradient">
              <stop offset="0%" stopColor="#ff00ff" />
              <stop offset="50%" stopColor="#00ffff" />
              <stop offset="100%" stopColor="#ffff00" />
            </linearGradient>
          </defs>
        </svg>

        <div className="progress-text">
          {timeLeft > 0 ? `${timeLeft}s` : "😢"}
        </div>
      </div>

      <button className="delete-btn" onClick={handleDelete}>
        ❌ Remove
      </button>
    </div>
  );
}

export default GoalCard;