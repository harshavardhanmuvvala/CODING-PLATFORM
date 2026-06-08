import { BarChart3, BookOpen, Code2, GraduationCap, LineChart, Trophy, User } from "lucide-react";

export interface ProblemPreview {
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topics: string[];
  companies: string[];
  acceptance: number;
  solved: boolean;
}

export const topics = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Trees",
  "BST",
  "Heaps",
  "Graphs",
  "Dynamic Programming",
  "Greedy",
  "Backtracking",
  "Recursion",
  "Bit Manipulation"
];

export const problems: ProblemPreview[] = [
  {
    slug: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    topics: ["Arrays", "Hashing"],
    companies: ["Amazon", "Google"],
    acceptance: 81,
    solved: true
  },
  {
    slug: "validate-binary-search-tree",
    title: "Validate Binary Search Tree",
    difficulty: "Medium",
    topics: ["Trees", "BST", "Recursion"],
    companies: ["Microsoft", "Meta"],
    acceptance: 63,
    solved: false
  },
  {
    slug: "course-schedule",
    title: "Course Schedule",
    difficulty: "Medium",
    topics: ["Graphs", "Topological Sort"],
    companies: ["Google", "Uber"],
    acceptance: 58,
    solved: false
  },
  {
    slug: "word-ladder",
    title: "Word Ladder",
    difficulty: "Hard",
    topics: ["Graphs", "BFS"],
    companies: ["LinkedIn", "Amazon"],
    acceptance: 42,
    solved: false
  }
];

export const navItems = [
  { id: "problems", label: "Problems", icon: Code2 },
  { id: "editor", label: "Editor", icon: BookOpen },
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "interview", label: "Interview", icon: GraduationCap },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "profile", label: "Profile", icon: User },
  { id: "analytics", label: "Analytics", icon: LineChart }
];

export const weeklyActivity = [
  { day: "Mon", solved: 3 },
  { day: "Tue", solved: 2 },
  { day: "Wed", solved: 5 },
  { day: "Thu", solved: 1 },
  { day: "Fri", solved: 4 },
  { day: "Sat", solved: 6 },
  { day: "Sun", solved: 2 }
];

export const topicPerformance = [
  { topic: "Arrays", score: 92 },
  { topic: "Trees", score: 58 },
  { topic: "DP", score: 64 },
  { topic: "Graphs", score: 47 },
  { topic: "Greedy", score: 74 }
];
