import {
  Bookmark,
  Bot,
  CheckCircle2,
  Clock,
  Filter,
  Play,
  Search,
  Sparkles,
  Timer,
  Zap
} from "lucide-react";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { navItems, problems, topicPerformance, topics, weeklyActivity } from "./data";

type Page = "landing" | "problems" | "editor" | "dashboard" | "interview" | "leaderboard" | "profile" | "analytics";

const difficultyClass = {
  Easy: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Hard: "bg-rose-50 text-rose-700 border-rose-200"
};

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedProblem, setSelectedProblem] = useState(problems[1]);

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const topicMatch = selectedTopic === "All" || problem.topics.includes(selectedTopic);
      const difficultyMatch = selectedDifficulty === "All" || problem.difficulty === selectedDifficulty;
      return topicMatch && difficultyMatch;
    });
  }, [selectedDifficulty, selectedTopic]);

  return (
    <div className="min-h-screen bg-[#f7f8fb]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button className="flex items-center gap-2" onClick={() => setPage("landing")}>
            <span className="grid h-9 w-9 place-items-center rounded bg-ink text-white">
              <Bot size={19} />
            </span>
            <span className="text-left">
              <strong className="block leading-tight">InterviewOS</strong>
              <span className="block text-xs text-steel">AI coding prep</span>
            </span>
          </button>
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.slice(0, 6).map((item) => (
              <button
                key={item.id}
                className={`flex items-center gap-2 rounded px-3 py-2 text-sm ${
                  page === item.id ? "bg-ink text-white" : "text-steel hover:bg-slate-100"
                }`}
                onClick={() => setPage(item.id as Page)}
                title={item.label}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </nav>
          <button
            className="flex items-center gap-2 rounded bg-mint px-4 py-2 text-sm font-semibold text-white"
            onClick={() => setPage("interview")}
          >
            <Timer size={16} />
            Start Mock
          </button>
        </div>
      </header>

      {page === "landing" && <Landing setPage={setPage} />}
      {page === "problems" && (
        <Problems
          filteredProblems={filteredProblems}
          selectedDifficulty={selectedDifficulty}
          selectedTopic={selectedTopic}
          setSelectedDifficulty={setSelectedDifficulty}
          setSelectedTopic={setSelectedTopic}
          setSelectedProblem={setSelectedProblem}
          setPage={setPage}
        />
      )}
      {page === "editor" && <Editor problem={selectedProblem} />}
      {page === "dashboard" && <Dashboard />}
      {page === "analytics" && <Dashboard />}
      {page === "interview" && <InterviewMode />}
      {page === "leaderboard" && <Leaderboard />}
      {page === "profile" && <Profile />}
    </div>
  );
}

function Landing({ setPage }: { setPage: (page: Page) => void }) {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_420px] lg:py-16">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded border border-mint/30 bg-mint/10 px-3 py-1 text-sm font-medium text-emerald-800">
              <Sparkles size={15} />
              Adaptive interview preparation
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-ink md:text-6xl">
              AI Coding Interview Platform
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">
              Practice problems, submit code, get interviewer-style hints, review quality feedback,
              and follow a recommendation path based on your weak topics.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="rounded bg-ink px-5 py-3 font-semibold text-white" onClick={() => setPage("problems")}>
                Browse Problems
              </button>
              <button
                className="rounded border border-slate-300 bg-white px-5 py-3 font-semibold text-ink"
                onClick={() => setPage("dashboard")}
              >
                View Dashboard
              </button>
            </div>
          </div>
          <div className="border-l border-slate-200 pl-0 lg:pl-8">
            <div className="grid gap-3">
              {[
                ["Judge", "C++, Python, Java submissions with execution metrics."],
                ["AI Assistant", "Hints, failed-case explanation, complexity coaching."],
                ["Review", "Quality, readability, efficiency, maintainability scores."],
                ["Recommendations", "Next problems from solved history and weak topics."]
              ].map(([title, body]) => (
                <div key={title} className="rounded border border-slate-200 bg-slate-50 p-4">
                  <strong>{title}</strong>
                  <p className="mt-1 text-sm leading-6 text-steel">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Dashboard compact />
    </main>
  );
}

function Problems(props: {
  filteredProblems: typeof problems;
  selectedTopic: string;
  selectedDifficulty: string;
  setSelectedTopic: (value: string) => void;
  setSelectedDifficulty: (value: string) => void;
  setSelectedProblem: (problem: (typeof problems)[number]) => void;
  setPage: (page: Page) => void;
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Problem List</h2>
          <p className="text-sm text-steel">Filter by difficulty, topic, and company readiness.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="flex items-center gap-2 rounded border border-slate-300 bg-white px-3 py-2 text-sm">
            <Filter size={16} />
            <select value={props.selectedDifficulty} onChange={(event) => props.setSelectedDifficulty(event.target.value)}>
              {["All", "Easy", "Medium", "Hard"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 rounded border border-slate-300 bg-white px-3 py-2 text-sm">
            <Search size={16} />
            <select value={props.selectedTopic} onChange={(event) => props.setSelectedTopic(event.target.value)}>
              {["All", ...topics].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="overflow-hidden rounded border border-slate-200 bg-white">
        {props.filteredProblems.map((problem) => (
          <button
            key={problem.slug}
            className="grid w-full grid-cols-1 gap-3 border-b border-slate-100 p-4 text-left last:border-b-0 md:grid-cols-[1fr_130px_120px_90px]"
            onClick={() => {
              props.setSelectedProblem(problem);
              props.setPage("editor");
            }}
          >
            <span>
              <span className="flex items-center gap-2 font-semibold">
                {problem.solved && <CheckCircle2 className="text-mint" size={17} />}
                {problem.title}
              </span>
              <span className="mt-1 flex flex-wrap gap-2 text-xs text-steel">
                {problem.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </span>
            </span>
            <span className={`w-fit rounded border px-2 py-1 text-xs font-semibold ${difficultyClass[problem.difficulty]}`}>
              {problem.difficulty}
            </span>
            <span className="text-sm text-steel">{problem.companies.join(", ")}</span>
            <span className="text-sm font-medium">{problem.acceptance}%</span>
          </button>
        ))}
      </div>
    </main>
  );
}

function Editor({ problem }: { problem: (typeof problems)[number] }) {
  return (
    <main className="grid min-h-[calc(100vh-65px)] grid-cols-1 lg:grid-cols-[440px_1fr]">
      <section className="border-r border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{problem.title}</h2>
            <p className="mt-2 text-sm text-steel">{problem.topics.join(" / ")}</p>
          </div>
          <button className="rounded border border-slate-300 p-2" title="Bookmark problem">
            <Bookmark size={18} />
          </button>
        </div>
        <p className="mt-5 leading-7 text-steel">
          Given the input constraints, design an algorithm that returns the required result while explaining
          correctness and complexity during the interview.
        </p>
        <div className="mt-5 rounded border border-slate-200 bg-slate-50 p-4 text-sm">
          <strong>Example</strong>
          <pre className="mt-2 whitespace-pre-wrap text-steel">Input: nums = [2,7,11,15], target = 9{"\n"}Output: [0,1]</pre>
        </div>
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded bg-coral px-4 py-3 font-semibold text-white">
          <Bot size={18} />
          Ask for Hint
        </button>
      </section>
      <section className="flex flex-col bg-[#101826] text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <select className="rounded bg-white/10 px-3 py-2 text-sm">
            <option>Python</option>
            <option>C++</option>
            <option>Java</option>
          </select>
          <button className="flex items-center gap-2 rounded bg-mint px-4 py-2 text-sm font-semibold text-white">
            <Play size={16} />
            Run Code
          </button>
        </div>
        <textarea
          className="min-h-[420px] flex-1 resize-none bg-[#101826] p-5 font-mono text-sm leading-7 text-slate-100 outline-none"
          defaultValue={`def solve(nums, target):\n    seen = {}\n    for index, value in enumerate(nums):\n        need = target - value\n        if need in seen:\n            return [seen[need], index]\n        seen[value] = index\n    return []`}
        />
        <div className="border-t border-white/10 bg-[#182235] p-4">
          <div className="grid gap-3 md:grid-cols-4">
            {["Accepted", "42 ms", "18 MB", "12 / 12 tests"].map((item) => (
              <div key={item} className="rounded border border-white/10 bg-white/5 p-3 text-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Dashboard({ compact = false }: { compact?: boolean }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      {!compact && <h2 className="mb-5 text-2xl font-bold">Learning Analytics Dashboard</h2>}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Solved", "42"],
          ["Acceptance", "71%"],
          ["Avg Difficulty", "Medium"],
          ["Daily Streak", "8"]
        ].map(([label, value]) => (
          <div key={label} className="rounded border border-slate-200 bg-white p-4">
            <p className="text-sm text-steel">{label}</p>
            <strong className="mt-2 block text-2xl">{value}</strong>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <ChartPanel title="Weekly Activity">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="solved" fill="#24b47e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Topic Performance">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={topicPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="topic" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#ef6f5e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartPanel>
      </div>
    </main>
  );
}

function ChartPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded border border-slate-200 bg-white p-4">
      <h3 className="mb-3 font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function InterviewMode() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <section className="rounded border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Mock Technical Interview</h2>
            <span className="flex items-center gap-2 rounded border border-amber-200 bg-amber-50 px-3 py-1 text-sm text-amber-700">
              <Clock size={16} />
              45 min
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {["Company set", "Timed round", "AI interviewer"].map((item) => (
              <button key={item} className="rounded border border-slate-300 bg-slate-50 px-4 py-3 text-left font-medium">
                {item}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded border border-slate-200 bg-[#101826] p-4 text-white">
            <p className="text-sm text-slate-300">Interviewer</p>
            <p className="mt-2 leading-7">
              Walk me through your approach before coding. I will ask follow-up questions about edge
              cases, complexity, and possible optimizations.
            </p>
          </div>
        </section>
        <aside className="rounded border border-slate-200 bg-white p-5">
          <h3 className="font-semibold">Report Rubric</h3>
          {["Problem solving", "Coding", "Optimization", "Communication"].map((item) => (
            <div key={item} className="mt-4 flex items-center justify-between">
              <span>{item}</span>
              <span className="rounded bg-slate-100 px-2 py-1 text-sm">0-100</span>
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
}

function Leaderboard() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-5 text-2xl font-bold">Leaderboard</h2>
      <div className="rounded border border-slate-200 bg-white">
        {["Aarav", "Maya", "Jordan", "Sofia", "Liam"].map((name, index) => (
          <div key={name} className="grid grid-cols-[60px_1fr_120px] border-b border-slate-100 p-4 last:border-b-0">
            <span>#{index + 1}</span>
            <strong>{name}</strong>
            <span>{96 - index * 7} solved</span>
          </div>
        ))}
      </div>
    </main>
  );
}

function Profile() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <section className="rounded border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-bold">Profile</h2>
        <p className="mt-2 text-steel">Student account, recommendation preferences, bookmarks, and interview history.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["Weak topic: Graphs", "Target: SDE II", "Streak: 8 days"].map((item) => (
            <div key={item} className="rounded border border-slate-200 bg-slate-50 p-4">
              <Zap className="mb-2 text-coral" size={18} />
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
