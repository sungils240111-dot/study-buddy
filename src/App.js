import React, { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [isBlocking, setIsBlocking] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [focusMinutes, setFocusMinutes] = useState(25); // 기본 25분

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    let timer;
    if (isBlocking && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && isBlocking) {
      setIsBlocking(false);
      alert("집중 시간 종료! 수고했어요 💪");
    }
    return () => clearTimeout(timer);
  }, [isBlocking, timeLeft]);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { text: newTask, done: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const startFocus = () => {
    if (Notification.permission === "granted") {
      new Notification("숙제 도우미 📚", {
        body: "아직도 미루고 있나요? 저만 믿으세요!",
      });
    }
    setTimeLeft(focusMinutes * 60);
    setIsBlocking(true);
  };

  const completedTasks = tasks.filter((t) => t.done).length;
  const progressPercent = tasks.length ? (completedTasks / tasks.length) * 100 : 0;

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - timeLeft / (focusMinutes * 60));

  return (
    <div style={{ textAlign: "center", marginTop: 30, fontFamily: "sans-serif", padding: 10 }}>
      <h1>📘 Study Buddy</h1>
      <p>"아직도 미루고 있나요? 저만 믿으세요!"</p>

      {/* 숙제 입력 */}
      <div style={{ margin: "20px 0" }}>
        <input
          type="text"
          placeholder="숙제 입력..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: 8, width: "60%", maxWidth: 250, marginRight: 10 }}
        />
        <button onClick={addTask} style={{ padding: "8px 16px" }}>추가</button>
      </div>

      {/* 집중 시간 설정 */}
      <div style={{ marginBottom: 20 }}>
        <label>집중 시간 (분): </label>
        <input
          type="number"
          min="1"
          max="180"
          value={focusMinutes}
          onChange={(e) => setFocusMinutes(Number(e.target.value))}
          style={{ width: 60, padding: 5 }}
          disabled={isBlocking}
        />
      </div>

      {/* 숙제 리스트 */}
      {tasks.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <p>진행률: {Math.round(progressPercent)}%</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((t, i) => (
              <li
                key={i}
                onClick={() => toggleTask(i)}
                style={{
                  textDecoration: t.done ? "line-through" : "none",
                  cursor: "pointer",
                  marginBottom: 5,
                  padding: 5,
                  border: "1px solid #ccc",
                  borderRadius: 5,
                  maxWidth: 300,
                  margin: "5px auto"
                }}
              >
                {t.text}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 원형 타이머 */}
      <div style={{ margin: "30px auto", width: 120, height: 120, position: "relative" }}>
        <svg width={120} height={120}>
          <circle
            cx={60}
            cy={60}
            r={radius}
            stroke="#eee"
            strokeWidth={10}
            fill="none"
          />
          <circle
            cx={60}
            cy={60}
            r={radius}
            stroke="#4caf50"
            strokeWidth={10}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
          <text
            x="60"
            y="68"
            textAnchor="middle"
            fontSize="18"
            fill="#333"
          >
            {isBlocking ? `${Math.floor(timeLeft/60)}:${('0'+(timeLeft%60)).slice(-2)}` : `${focusMinutes}:00`}
          </text>
        </svg>
      </div>

      <button
        onClick={startFocus}
        disabled={isBlocking}
        style={{
          padding: "12px 24px",
          fontSize: 16,
          backgroundColor: isBlocking ? "#aaa" : "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          cursor: isBlocking ? "not-allowed" : "pointer"
        }}
      >
        {isBlocking ? "집중 중..." : "집중 모드 시작"}
      </button>
    </div>
  );
}

export default App;
