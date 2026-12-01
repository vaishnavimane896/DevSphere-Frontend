import { FiAward, FiFileText, FiSend, FiTerminal, FiZap } from "react-icons/fi";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const views = [
  {
    id: "problems", label: "Problems", addLabel: "Add Problem", addNoun: "Problem",
    searchPlaceholder: "Search problems...", searchKeys: ["title", "tags"],
    selects: [{ key: "difficulty", label: "Difficulty", options: ["All Difficulties", "Easy", "Medium", "Hard"] }],
    columns: [cell.index, cell.title(), cell.status_badge("difficulty", "Difficulty"), cell.muted("tags", "Tags"), cell.muted("points", "Points"), cell.muted("submissions", "Submissions"), cell.status],
    fields: [
      { name: "title", label: "Problem title", placeholder: "e.g. Climbing Stairs" },
      { name: "slug", label: "URL slug", placeholder: "climbing-stairs", required: false },
      { name: "number", label: "Problem number", type: "number", placeholder: "101", required: false },
      { name: "difficulty", label: "Difficulty", type: "select", options: ["Easy", "Medium", "Hard"] },
      { name: "tags", label: "Tags", placeholder: "Arrays, DP" },
      { name: "points", label: "Leaderboard points", type: "number", placeholder: "100", required: false },
      { name: "challengeDate", label: "Daily challenge date", type: "date", required: false },
      { name: "statement", label: "Problem statement", type: "textarea", rows: 6, full: true, placeholder: "Describe the task and expected output..." },
      { name: "examples", label: "Examples (JSON or text)", type: "textarea", rows: 4, full: true, required: false, placeholder: "[{\"input\":\"...\",\"output\":\"...\"}]" },
      { name: "constraints", label: "Constraints", type: "textarea", rows: 4, full: true, required: false },
      { name: "starterCode", label: "Starter code", type: "textarea", rows: 8, full: true, placeholder: "function solve(input) {\n  // your code\n}" },
      { name: "testCases", label: "Test cases (JSON)", type: "textarea", rows: 6, full: true, placeholder: "[{\"input\":\"...\",\"expected\":\"...\"}]" },
      { name: "hints", label: "Hints", type: "textarea", rows: 4, full: true, required: false },
      { name: "editorial", label: "Editorial / solution notes", type: "textarea", rows: 6, full: true, required: false },
    ],
  },
];

export default function CodingPage() {
  return (
    <ManagerPage
      icon={FiTerminal}
      title="Coding" subtitle="Problems and the points they award on the leaderboard." noun="problem" views={views}
      stats={(d) => [
        { icon: FiFileText, label: "Problems", value: d.problems.length },
        { icon: FiSend, label: "Submissions", value: d.problems.reduce((n, p) => n + (p.submissions || 0), 0), tone: "info" },
        { icon: FiAward, label: "Points available", value: d.problems.reduce((n, p) => n + (p.points || 0), 0), tone: "success" },
        { icon: FiZap, label: "Hard problems", value: d.problems.filter((p) => p.difficulty === "Hard").length, tone: "warning" },
      ]}
    />
  );
}
