import { useEffect, useState } from "react";

function GoalCard({ goal, onDelete }) {

  // ✅ Calculate progress based on deadline
  const getProgress = () => {
    const today = new Date();
    const end = new Date(goal.deadline);

    const totalDays = 30; // simple assumption
    const daysLeft = Math.ceil((end - today) / (1000 * 60 * 60 * 24));

    let percent = ((totalDays - daysLeft) / totalDays) * 100;

    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;

    return Math.round(percent);
  };

  const [progress, setProgress] = useState(getProgress());

  useEffect(() => {
    // update every day (or refresh)
    setProgress(getProgress());
  }, [goal.deadline]);

  // ✅ Days left
  const getDaysLeft = () => {
    const today = new Date();
    const end = new Date(goal.deadline);

    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const daysLeft = getDaysLeft();

  // ✅ Delete
  const handleDelete = async () => {
    await fetch(`http://127.0.0.1:3000/api/goals/${goal.id}`, {
      method: "DELETE",
    });
    onDelete(goal.id);
  };

  // ✅ Circle math
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const stroke = circumference - (progress / 100) * circumference;

  return (
    <div className="card neon-card">
      <h3>{goal.title}</h3>
      <p>{goal.description}</p>

      {/* ✅ PROGRESS RING */}
      <div className="progress-container">
        <svg width="100" height="100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="8"
            fill="none"
          />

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
              <stop offset="0%" stopColor="#ffb6c1" />
              <stop offset="50%" stopColor="#add8e6" />
              <stop offset="100%" stopColor="#dda0dd" />
            </linearGradient>
          </defs>
        </svg>

        {/* ✅ SHOW % */}
        <div className="progress-text">
          {progress}%
        </div>
      </div>

      {/* ✅ DAYS LEFT */}
      <p>
        {daysLeft > 0 ? `${daysLeft} days left` : "⛔ Done"}
      </p>

      {/* ✅ FIXED REMOVE BUTTON */}
      <button className="delete-btn" onClick={handleDelete}>
        REMOVE
      </button>
    </div>
  );
}

export default GoalCard;