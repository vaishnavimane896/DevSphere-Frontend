export const STAGES = ["Ideation", "MVP in Progress", "Alpha Testing", "Production"];
export const DIFFICULTIES = ["Beginner Friendly", "Intermediate", "Advanced"];

export const slotsLabel = (n) => `${n} ${Number(n) === 1 ? "slot" : "slots"}`;
export const stageOf = (project) => project.status?.stage || project.status?.label || "Ideation";
