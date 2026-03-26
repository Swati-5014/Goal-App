import { useState } from "react";

function GoalForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Clicked ✅");

    try {
      const res = await fetch("http://127.0.0.1:3000/api/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          goal: {
            title,
            description,
            deadline,
            progress: 0,
          },
        }),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (!res.ok) {
        alert(data.errors?.join(", ") || "Failed ❌");
        return;
      }

      onAdd(data);

      setTitle("");
      setDescription("");
      setDeadline("");

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* ✅ Placeholder restored */}
      <input
        placeholder="🎯 Goal title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      {/* ✅ Placeholder restored */}
      <input
        placeholder="📝 Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />

      <button type="submit">Add Goal</button>
    </form>
  );
}

export default GoalForm;