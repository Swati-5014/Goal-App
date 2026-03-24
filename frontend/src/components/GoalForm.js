import { useState } from "react";

function GoalForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [seconds, setSeconds] = useState(60);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Clicked");

    try {
      const res = await fetch("http://127.0.0.1:3000/api/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          goal: { title, description, seconds },
        }),
      });

      if (!res.ok) throw new Error("Failed to create goal");

      await res.json();

      setTitle("");
      setDescription("");
      setSeconds(60);
      onAdd();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="🎯 Goal title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="📝 Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="number"
        value={seconds}
        onChange={(e) => setSeconds(e.target.value)}
      />

      <button type="submit">⚡ Add Goal</button>
    </form>
  );
}

export default GoalForm;