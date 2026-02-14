"use client";

import { useState } from "react";

export default function Home() {
  const [mode, setMode] = useState("summarize");
  const [tone, setTone] = useState("Simple");
  const [target, setTarget] = useState("Tamil");

  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const MODES = [
    { key: "summarize", label: "Summarize" },
    { key: "rewrite", label: "Rewrite" },
    { key: "translate", label: "Translate" },
  ];

  function loadSample() {
    setText("This is a sample text content for testing the AI transformer.");
  }

  function clearAll() {
    setText("");
    setOutput("");
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
  }

  async function handleTransform() {
    if (!text.trim()) return;

    setLoading(true);
    setOutput("");

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: text,
          mode,
          tone: mode === "rewrite" ? tone : undefined,
          target: mode === "translate" ? target : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error("Request failed");

      setOutput(data.output);
    } catch (error) {
      setOutput("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-zinc-900 text-white">
      <div className="mx-auto max-w-5xl px-4 py-12">
        
        
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            AI Text Transformer
          </h1>
          <p className="mt-3 text-zinc-300 text-lg">
            Summarize, Rewrite, and Translate beautifully ✨
          </p>
        </header>

      
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6">

          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

            
            <div className="flex flex-wrap gap-3">
              {MODES.map((eachmode) => {
                const isActive = mode === eachmode.key;

                return (
                  <button
                    key={eachmode.key}
                    onClick={() => setMode(eachmode.key)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 shadow-md
                      ${
                        isActive
                          ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-black scale-105"
                          : "bg-white/10 hover:bg-white/20 text-white"
                      }
                    `}
                  >
                    {eachmode.label}
                  </button>
                );
              })}
            </div>

          
            <div className="flex gap-3">
              <button
                onClick={loadSample}
                className="rounded-xl bg-white/10 px-4 py-2 text-sm hover:bg-white/20 transition"
              >
                Load Sample
              </button>

              <button
                onClick={clearAll}
                className="rounded-xl bg-red-500/20 text-red-300 px-4 py-2 text-sm hover:bg-red-500/30 transition"
              >
                Clear
              </button>
            </div>
          </div>

         
          <div className="grid gap-6 md:grid-cols-2">

           
            <div className="space-y-4">
              <label className="text-sm text-zinc-300">Input</label>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here…"
                className="h-64 w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-4 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
              />

           
              {mode === "rewrite" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Tone</span>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="rounded-xl bg-blue-600 text-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 hover:bg-blue-700 transition"
                  >
                    <option value="Simple">Simple</option>
                    <option value="Professional">Professional</option>
                    <option value="Friendly">Friendly</option>
                    <option value="Funny">Funny</option>
                  </select>
                </div>
              )}

            
              {mode === "translate" && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-300">Target</span>
                  <select
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="rounded-xl bg-purple-600 text-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-400 hover:bg-purple-700 transition"
                  >
                    <option value="English (US)">English (US)</option>
                    <option value="English (UK)">English (UK)</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Spanish">Spanish</option>
                    <option value="German">German</option>
                    <option value="French">French</option>
                  </select>
                </div>
              )}

           
              <button
                onClick={handleTransform}
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-3 text-sm font-semibold text-black shadow-lg hover:scale-[1.02] transition disabled:opacity-50"
              >
                {loading ? "Thinking..." : "Transform"}
              </button>
            </div>

          
            <div className="space-y-4">
              <label className="text-sm text-zinc-300">Output</label>

              <div className="h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-white/5 p-4 text-sm shadow-inner">
                {output || (
                  <span className="text-zinc-400">
                    Your transformed text will appear here.
                  </span>
                )}
              </div>

              <button
                onClick={handleCopy}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-medium shadow-md hover:scale-105 transition"
              >
                Copy
              </button>

              
            </div>
          </div>
        </div>


      </div>
    </main>
  );
}
