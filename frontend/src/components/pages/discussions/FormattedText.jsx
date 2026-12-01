import { cn } from "../../../utils/cn";

// Renders plain text with two bits of markup that matter on a developer forum:
//   ```code blocks```  and  `inline code`.  Everything else stays plain text (no HTML is injected).
function Inline({ text }) {
  return text.split(/(`[^`\n]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2
      ? <code key={i} className="px-1.5 py-0.5 rounded bg-surface-container font-code text-[0.85em]">{part.slice(1, -1)}</code>
      : <span key={i}>{part}</span>
  );
}

export default function FormattedText({ text = "", className }) {
  const parts = text.split(/```(?:[\w+-]*\n)?([\s\S]*?)```/g);
  return (
    <div className={cn("text-sm leading-relaxed text-on-surface space-y-3 break-words", className)}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre key={i} className="overflow-x-auto rounded-lg bg-inverse-surface text-inverse-on-surface p-3.5 font-code text-[13px] leading-relaxed">
            <code>{part.replace(/\n$/, "")}</code>
          </pre>
        ) : part.trim() ? (
          <p key={i} className="whitespace-pre-wrap"><Inline text={part.trim()} /></p>
        ) : null
      )}
    </div>
  );
}
