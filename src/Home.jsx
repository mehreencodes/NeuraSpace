import { motion } from "framer-motion";

export default function Home({ user, logout, setPage }) {
  return (
   

    <div className="app">

      {/* BACKGROUND */}
      <div className="bgGlow"></div>

      {/* HEADER (LOGO MOVED HERE) */}
      <div className="header glass">

        <div className="logo">✦ NeuraSpace</div>

        <div>
         <button onClick={logout} className="btn-primary">
  Logout
</button>
        </div>

      </div>

     {/* HERO */}
<motion.div
  className="heroSection glass"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  {/* SMALL TAG */}
  <motion.div
    className="tag"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.1 }}
  >
    ✨ Your Personal Focus Space
  </motion.div>

  <motion.h1
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    Focus Better. Work Smarter. Achieve More.
  </motion.h1>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.8 }}
    transition={{ delay: 0.35 }}
  >
    A calm productivity system designed to remove distractions,
    build consistency, and help you stay in flow state.
  </motion.p>

  {/* FEATURES MINI ROW */}
  <div className="features">
    <div>⚡ Fast Focus</div>
    <div>📊 Smart Tracking</div>
    <div>🧠 Clarity Mode</div>
  </div>

  <motion.button
    className="startBtn"
    onClick={() => setPage("app")}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
  >
    🚀 Start Focus Session
  </motion.button>
</motion.div>
    

    
    </div>
);
}
