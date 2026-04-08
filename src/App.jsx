/*import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import Home from "./Home";
import "./index.css";

export default function App() {

  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");


  const [page, setPage] = useState("home");


  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);


  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");



  const [streak, setStreak] = useState(1);

  const quotes = [
    "Discipline beats motivation.",
    "Small progress is still progress.",
    "Focus creates freedom.",
    "Do it even when you don’t feel like it.",
  ];

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

 
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("neura_user"));
    if (saved) setUser(saved);
  }, []);


  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setSeconds((s) => (s > 0 ? s - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };


  const handleAuth = () => {
    if (!name || !password) return;
    const fakeUser = { name };
    setUser(fakeUser);
    localStorage.setItem("neura_user", JSON.stringify(fakeUser));
  };

  const logout = () => {
    setUser(null);
    setPage("home");
    localStorage.removeItem("neura_user");
  };


  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        done: false,
        priority,
      },
    ]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };


  const done = tasks.filter((t) => t.done).length;
  const pending = tasks.length - done;

  const data = [
    { name: "Done", value: done },
    { name: "Pending", value: pending },
  ];

  const COLORS = ["#301423", "#7a2a50"];

  const productivityScore = Math.min(
    100,
    sessions * 10 + streak * 5
  );


  if (!user) {
    return (
    

      <div className="authPage">
        <motion.div
          className="authBox glass"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>NeuraSpace</h1>

          <p>{mode === "login" ? "Login" : "Signup"}</p>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleAuth}>
            {mode === "login" ? "Login" : "Signup"}
          </button>

          <p
            className="switch"
            onClick={() =>
              setMode(mode === "login" ? "signup" : "login")
            }
          >
            Switch Mode
          </p>
        </motion.div>
      </div>
    );
  }


  
  if (page === "home") {
    return (
      <Home
        user={user}
        logout={logout}
        setPage={setPage}
      />
     
    );
  }

 
  return (
    <div className="app">

    
     
      <motion.div className="timerBox glass">
        <h1>{formatTime()}</h1>

        <div className="btnRow">
          <button
            onClick={() => {
              setRunning(true);
              setSessions(sessions + 1);
            }}
          >
            Start
          </button>

          <button onClick={() => setRunning(false)}>
            Pause
          </button>

          <button
            onClick={() => {
              setSeconds(1500);
              setRunning(false);
            }}
          >
            Reset
          </button>
        </div>

        <p>Focus Mode • Stay Productive 🚀</p>
      </motion.div>


      <div className="glass quoteBox">
        💡 {randomQuote}
      </div>
  
      <div className="inputBox glass">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

       <button onClick={addTask} className="btn-secondary" >
  Add
</button>
      </div>

      <div className="glass chartBox">

  {tasks.length === 0 ? (
    <div className="emptyChart">
      📊
      <h3>No Data Yet</h3>
      <p>Add tasks to see progress</p>
    </div>
  ) : (
    <PieChart width={220} height={220}>
      <Pie data={data} dataKey="value" outerRadius={80}>
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  )}

</div>
   

    
      <div className="taskList">
        {tasks.map((t) => (
          <div key={t.id} className="task glass">
            <div>
              <b>{t.text}</b>
              <small> ({t.priority})</small>
            </div>

            <button onClick={() => deleteTask(t.id)}>
              ❌
            </button>
          </div>
        ))}
      </div>

     
      <div className="grid">
        <div className="glass card">
          <h3>🔥 Streak</h3>
          <h2>{streak} Days</h2>
        </div>

        <div className="glass card">
          <h3>Sessions</h3>
          <h2>{sessions}</h2>
        </div>

        <div className="glass card">
          <h3>Score</h3>
          <h2>{productivityScore}/100</h2>
        </div>
      </div>





 

 
    <button onClick={() => setPage("home")} className="backBtn">
      ⬅ Back to Home
    </button>

   


     

    </div>
  );
}*/






import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import Home from "./Home";
import "./index.css";

export default function App() {
  /* ---------------- AUTH ---------------- */
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  /* ---------------- PAGE CONTROL ---------------- */
  const [page, setPage] = useState("home");

  /* ---------------- TIMER ---------------- */
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  /* ---------------- TASKS ---------------- */
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");

  /* ---------------- STREAK ---------------- */
  const [streak, setStreak] = useState(1);

  const quotes = [
    "Discipline beats motivation.",
    "Small progress is still progress.",
    "Focus creates freedom.",
    "Do it even when you don’t feel like it.",
  ];

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("neura_user"));
    if (saved) setUser(saved);
  }, []);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setSeconds((s) => (s > 0 ? s - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleAuth = () => {
    if (!name || !password) return;
    const fakeUser = { name };
    setUser(fakeUser);
    localStorage.setItem("neura_user", JSON.stringify(fakeUser));
  };

  const logout = () => {
    setUser(null);
    setPage("home");
    localStorage.removeItem("neura_user");
  };

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        done: false,
        priority,
      },
    ]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const done = tasks.filter((t) => t.done).length;
  const pending = tasks.length - done;

  const data = [
    { name: "Done", value: done },
    { name: "Pending", value: pending },
  ];

  const COLORS = ["#301423", "#7a2a50"];

  const productivityScore = Math.min(
    100,
    sessions * 10 + streak * 5
  );

  /* ---------------- LOGIN ---------------- */
  if (!user) {
    return (
      <div className="authPage" >
        <motion.div
          className="authBox glass" 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>NeuraSpace</h1>

          <p>{mode === "login" ? "Login" : "Signup"}</p>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-primary" onClick={handleAuth}>
            {mode === "login" ? "Login" : "Signup"}
          </button>

          <p
            className="switch"
            onClick={() =>
              setMode(mode === "login" ? "signup" : "login")
            }
          >
            Switch Mode
          </p>
        </motion.div>
      </div>
    );
  }

  /* ---------------- HOME PAGE ---------------- */
  if (page === "home") {
    return <Home user={user} logout={logout} setPage={setPage} />;
  }



if (page === "tasks") {
  return (
    <div className="app">
      <h2>📋 Tasks</h2>

      <div className="taskList">

        {/* EMPTY STATE */}
        {tasks.length === 0 ? (
          <div className="glass" style={{
            textAlign: "center",
            padding: "20px",
            opacity: 0.7
          }}>
            📭 No tasks yet<br />
            <small>Add your first task to get started</small>
          </div>
        ) : (

          /* TASK LIST */
          tasks.map((t) => (
            <div key={t.id} className="task glass">
              <b>{t.text}</b>
              <small> ({t.priority})</small>

              <button onClick={() => deleteTask(t.id)}>
                ❌
              </button>
            </div>
          ))
        )}

      </div>

      <button className="btn-secondary" onClick={() => setPage("app")}>
        ⬅ Back
      </button>
    </div>
  );
}
if (page === "stats") {
  return (
    <div className="app">
      <h2>📊 Stats</h2>

      <div className="glass chartBox">
        {tasks.length === 0 ? (
          <p>No Data Yet</p>
        ) : (
          <PieChart width={220} height={220}>
            <Pie data={data} dataKey="value" outerRadius={80}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        )}
      </div>

      <button className="btn-secondary" onClick={() => setPage("app")}>
        ⬅ Back
      </button>
    </div>
  );
}











  /* ---------------- MAIN APP ---------------- */
  return (
    <div className="app">

      {/* ================= NAVBAR (ADDED) ================= */}
      <div className="glass" style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 16px",
        marginBottom: "20px",
        borderRadius: "14px"
      }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary" onClick={() => setPage("home")}>🏠 Home</button>
          <button className="btn-secondary" onClick={() => setPage("tasks")}>📋 Tasks</button>
          <button className="btn-secondary" onClick={() => setPage("focus")}>⏱ Focus</button>
          <button className="btn-secondary" onClick={() => setPage("stats")}>📊 Stats</button>
        </div>

        <button onClick={logout} className="btn-primary">
          Logout
        </button>
      </div>

      {/* ================= MINI DASHBOARD (ADDED) ================= */}
      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px"
      }}>
        <div className="glass"  style={{ flex: 1, padding: "12px", textAlign: "center" }}>
          🔥 {streak} Streak
        </div>

        <div className="glass" style={{ flex: 1, padding: "12px", textAlign: "center" }}>
          ⏱ {sessions} Sessions
        </div>

        <div className="glass" style={{ flex: 1, padding: "12px", textAlign: "center" }}>
          📌 {tasks.length} Tasks
        </div>
      </div>

      {/* ================= YOUR ORIGINAL UI (UNCHANGED) ================= */}

      <motion.div className="timerBox glass">
        <h1>{formatTime()}</h1>

        <div className="btnRow">
          <button
            onClick={() => {
              setRunning(true);
              setSessions(sessions + 1);
            }}
          >
            Start
          </button>

          <button onClick={() => setRunning(false)}>
            Pause
          </button>

          <button
            onClick={() => {
              setSeconds(1500);
              setRunning(false);
            }}
          >
            Reset
          </button>
        </div>

        <p>Focus Mode • Stay Productive 🚀</p>
      </motion.div>

      <div className="glass quoteBox">
        💡 {randomQuote}
      </div>

      <div className="inputBox glass">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button onClick={addTask} className="btn-secondary">
          Add
        </button>
      </div>

      <div className="glass chartBox">
        {tasks.length === 0 ? (
          <div className="emptyChart">
            📊
            <h3>No Data Yet</h3>
            <p>Add tasks to see progress</p>
          </div>
        ) : (
          <PieChart width={220} height={220}>
            <Pie data={data} dataKey="value" outerRadius={80}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        )}
      </div>

      <div className="taskList">
        {tasks.map((t) => (
          <div key={t.id} className="task glass">
            <div>
              <b>{t.text}</b>
              <small> ({t.priority})</small>
            </div>

            <button onClick={() => deleteTask(t.id)}>
              ❌
            </button>
          </div>
        ))}
      </div>

      <div className="grid">
        <div className="glass card">
          <h3>🔥 Streak</h3>
          <h2>{streak} Days</h2>
        </div>

        <div className="glass card">
          <h3>Sessions</h3>
          <h2>{sessions}</h2>
        </div>

        <div className="glass card">
          <h3>Score</h3>
          <h2>{productivityScore}/100</h2>
        </div>
      </div>

      <button onClick={() => setPage("home")} className="backBtn">
        ⬅ Back to Home
      </button>

    </div>
  );
}