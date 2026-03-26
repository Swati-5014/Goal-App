import GoalList from "./components/GoalList";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* 🌀 Background blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      {/* ✍️ Title */}
      <h1 className="title">Goal Vision Board</h1>

      {/* 📋 Goals */}
      <GoalList />
    </div>
  );
}

export default App;