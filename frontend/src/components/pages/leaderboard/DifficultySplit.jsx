/** Tiny Easy / Medium / Hard solved counts, colour-coded. */
export default function DifficultySplit({ easy = 0, medium = 0, hard = 0 }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs tabular-nums" aria-label={`${easy} easy, ${medium} medium, ${hard} hard solved`}>
      <span className="text-success">{easy}</span>
      <span className="text-warning">{medium}</span>
      <span className="text-critical">{hard}</span>
    </span>
  );
}
