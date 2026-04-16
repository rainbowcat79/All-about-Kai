import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useRef } from "react";

const INITIAL_POSTS = [
  {
    title: "Starting Point",
    content: "This is where I start building my digital identity space. Everything here grows with me."
  },
  {
    title: "Expression",
    content: "Being real isn’t about fitting in—it’s about making space for who you are."
  }
];

export default function PortfolioSite() {
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState("glitch");
  const [darkMode, setDarkMode] = useState(true);
  const [easterEgg, setEasterEgg] = useState(false);

  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const audioCtxRef = useRef(null);

  const themes = {
    glitch: "from-red-500 via-yellow-400 via-green-500 via-blue-500 to-purple-600",
    neon: "from-pink-500 via-fuchsia-500 via-cyan-400 to-blue-600",
    cottagecore: "from-green-200 via-emerald-100 to-yellow-100"
  };

  const playBeep = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "square";
      osc.frequency.setValueAtTime(520, ctx.currentTime);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {}
  };

  const handlePageChange = (p) => {
    setPage(p);
    playBeep();
  };

  const addPost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    setPosts([
      { title: newTitle, content: newContent },
      ...posts
    ]);
    setNewTitle("");
    setNewContent("");
    playBeep();
  };

  return (
    <div className={`min-h-screen relative overflow-hidden ${darkMode ? "text-white" : "text-black"}`}>

      {/* BASE BACKGROUND */}
      <div className={darkMode ? "absolute inset-0 bg-black" : "absolute inset-0 bg-white"} />

      {/* DIGITAL UNIVERSE PARTICLES */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:20px_20px] animate-pulse" />
      </div>

      {/* THEMED BACKGROUND */}
      <div className="absolute inset-0 opacity-40 animate-pulse">
        <div className={`w-full h-full bg-gradient-to-r ${themes[theme]}`} />
      </div>

      {/* GLITCH OVERLAY */}
      {theme === "glitch" && (
        <div className="absolute inset-0 pointer-events-none glitch" />
      )}

      <style>{`
        .glitch {
          background: repeating-linear-gradient(
            90deg,
            rgba(255,255,255,0.05) 0px,
            rgba(0,0,0,0.05) 2px,
            transparent 4px
          );
          animation: glitchMove 2s infinite linear;
        }

        @keyframes glitchMove {
          0% { transform: translate(0,0); }
          20% { transform: translate(-2px,1px); }
          40% { transform: translate(2px,-1px); }
          60% { transform: translate(-1px,2px); }
          80% { transform: translate(1px,-2px); }
          100% { transform: translate(0,0); }
        }
      `}</style>

      <div className="relative z-10 max-w-5xl mx-auto p-6 space-y-8">

        {/* TOP CONTROLS */}
        <div className="flex justify-center flex-wrap gap-3">
          <Button onClick={() => { setDarkMode(!darkMode); playBeep(); }}>
            Toggle {darkMode ? "Light" : "Dark"}
          </Button>

          <Button onClick={() => { setEasterEgg(!easterEgg); playBeep(); }}>
            ???
          </Button>

          {Object.keys(themes).map((t) => (
            <Button
              key={t}
              onClick={() => { setTheme(t); playBeep(); }}
              className={theme === t ? "bg-white text-black" : "bg-white/10"}
            >
              {t}
            </Button>
          ))}
        </div>

        {/* NAV */}
        <div className="flex justify-center gap-4 flex-wrap">
          {["home", "projects", "blog", "contact"].map((p) => (
            <Button
              key={p}
              onClick={() => handlePageChange(p)}
              className={page === p ? "bg-white text-black" : "bg-white/10"}
            >
              {p.toUpperCase()}
            </Button>
          ))}
        </div>

        {/* HEADER + PROFILE */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-400 to-pink-500 flex items-center justify-center text-xl font-bold">
              KXL
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold">Kai Xavior Littlepage</h1>
          <p className="opacity-80">A creative identity-building digital universe</p>
        </motion.div>

        {/* EASTER EGG */}
        {easterEgg && (
          <Card className="bg-white/10 border-white/30 backdrop-blur">
            <CardContent className="p-6 text-center space-y-2">
              <h2 className="text-2xl font-bold">You found it.</h2>
              <p className="opacity-80">Hidden mode unlocked: creative core active.</p>
            </CardContent>
          </Card>
        )}

        {/* HOME */}
        {page === "home" && (
          <div className="space-y-6">
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold">About Me</h2>
                <p>
                  Hey, I’m Kai. I like creativity, storytelling, music, and building digital things.
                  I’m figuring out who I am while expressing myself honestly.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold">Family & Friends</h2>
                <p>
                  My brother loves gaming and Legos and always tries to make me laugh when things get heavy.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold">Expression</h2>
                <p>
                  I care about being real and expressing myself in ways that feel authentic.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* PROJECTS */}
        {page === "projects" && (
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="p-6 space-y-2">
              <h2 className="text-2xl font-semibold">Projects</h2>
              <p>Creative writing, web experiments, and digital art coming soon.</p>
              <p className="opacity-70">Deploy-ready for Vercel or GitHub Pages.</p>
            </CardContent>
          </Card>
        )}

        {/* BLOG (editable) */}
        {page === "blog" && (
          <div className="space-y-4">

            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6 space-y-3">
                <h2 className="text-2xl font-semibold">Write a new post</h2>

                <input
                  className="w-full p-2 text-black rounded"
                  placeholder="Title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />

                <textarea
                  className="w-full p-2 text-black rounded"
                  placeholder="Content"
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                />

                <Button onClick={addPost}>Publish</Button>
              </CardContent>
            </Card>

            {posts.map((post, i) => (
              <Card key={i} className="bg-white/10 backdrop-blur border-white/20">
                <CardContent className="p-6 space-y-2">
                  <h2 className="text-2xl font-semibold">{post.title}</h2>
                  <p>{post.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* CONTACT */}
        {page === "contact" && (
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="p-6 text-center space-y-4">
              <h2 className="text-2xl font-semibold">Contact</h2>
              <p>Want to collaborate or talk about something creative?</p>
              <Button onClick={playBeep} className="bg-indigo-500">Say Hello</Button>
            </CardContent>
          </Card>
        )}

        <footer className="text-center text-sm opacity-70 pt-10">
          © {new Date().getFullYear()} Kai Xavior Littlepage • Digital Universe Build
        </footer>
      </div>
    </div>
  );
}
