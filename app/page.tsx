"use client";

import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!username) return;

    setLoading(true);
    setData(null);

    const userRes = await fetch(
      `https://api.github.com/users/${username}`
    );
    const user = await userRes.json();

    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repos = await repoRes.json();

    let stars = 0;
    let topRepo = repos[0];

    repos.forEach((r: any) => {
      stars += r.stargazers_count || 0;

      if (
        r.stargazers_count >
        (topRepo?.stargazers_count || 0)
      ) {
        topRepo = r;
      }
    });

    setTimeout(() => {
      setData({ user, stars, topRepo });
      setLoading(false);
    }, 800); // fake loading za vibe
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-indigo-950 text-white flex flex-col items-center p-6">

      {/* HEADER */}
      <h1 className="text-4xl md:text-5xl font-extrabold mt-10 animate-pulse">
        🧠 GitHub Wrapped
      </h1>

      <p className="text-gray-400 mt-2 text-center">
        See your developer personality in seconds
      </p>

      {/* INPUT */}
      <div className="mt-8 flex gap-2">
        <input
          className="p-3 rounded-xl text-black w-64 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={generate}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition rounded-xl font-semibold"
        >
          Generate
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="mt-10 text-indigo-300 animate-bounce">
          Crunching GitHub data...
        </div>
      )}

      {/* RESULT CARD */}
      {data && (
        <div className="mt-10 w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl animate-fade-in">

          {/* avatar */}
          <div className="flex items-center gap-4">
            <img
              src={data.user.avatar_url}
              className="w-16 h-16 rounded-full border-2 border-indigo-500"
            />

            <div>
              <h2 className="text-xl font-bold">
                {data.user.login}
              </h2>
              <p className="text-gray-400">
                @{data.user.login}
              </p>
            </div>
          </div>

          {/* stats */}
          <div className="mt-6 space-y-3">
            <div className="bg-black/30 p-3 rounded-xl">
              ⭐ Total Stars:{" "}
              <span className="text-yellow-400 font-bold">
                {data.stars}
              </span>
            </div>

            <div className="bg-black/30 p-3 rounded-xl">
              🏆 Top Repo:{" "}
              <span className="text-green-400 font-bold">
                {data.topRepo?.name}
              </span>
            </div>
          </div>

          {/* persona */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-500/30">
            <p className="text-sm text-gray-300">
              Developer Persona
            </p>

            <p className="text-xl font-bold mt-1">
              {data.stars > 500
                ? "🚀 GitHub Celebrity"
                : data.stars > 100
                ? "📈 Rising Developer"
                : "🧑‍💻 Silent Coder"}
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <p className="mt-10 text-xs text-gray-500">
        built for dev vibes ⚡
      </p>
    </div>
  );
}