import { useEffect, useState } from "react";

export default function App() {
  const [apiHealth, setApiHealth] = useState("Checking API...");

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API unavailable"))))
      .then((data) => {
        if (active) setApiHealth(`API Connected (${data.status})`);
      })
      .catch(() => {
        if (active) setApiHealth("API offline (start apps/api on port 4000 to verify)");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#142B45] flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white border border-[#E3E7E8] rounded-xl p-8 shadow-sm">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#142B45] text-[#B89555]">
          Phase 1 • Module 1.4 Foundation
        </span>
        <h1 className="mt-4 text-2xl font-bold text-[#142B45]">
          Pankaj Kumar Financial Services
        </h1>
        <p className="mt-2 text-sm text-[#5C6875]">
          Bokaro Steel City, Jharkhand • React + Vite + JavaScript + Tailwind CSS foundation ready.
        </p>
        <div className="mt-6 p-4 rounded-lg bg-[#F7F5EF] border border-[#E3E7E8] text-sm">
          <strong className="text-[#142B45]">Backend Status:</strong>{" "}
          <span className="text-[#1F756F] font-medium">{apiHealth}</span>
        </div>
      </div>
    </main>
  );
}
