import { X } from "lucide-react";
import { TABS } from "../../../pages/discussions/helpers";
import FilterPills from "../../ui/filter-pills";
import SearchField from "../../ui/search-field";

/** Search + action button row, tab pills, and the active tag chip. Typing searches after a short pause (handled by the page). */
export default function DiscussionFilters({ search, onSearch, tab, onTab, tag, onClearTag, action }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchField value={search} onChange={onSearch} placeholder="Search discussions" className="flex-1" />
        {action}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <FilterPills label="Sort discussions" options={TABS} value={tab} onChange={onTab} />
        {tag && (
          <button type="button" onClick={onClearTag} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary-fixed px-4 text-[13px] font-bold text-primary hover:bg-primary-container/15">
            #{tag} <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
