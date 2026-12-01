import { CalendarCheck, LayoutGrid, ArrowUpDown, X } from "lucide-react";
import SearchField from "../../ui/search-field";
import SelectField from "../../ui/select-field";

const SORT_OPTIONS = ["Top rated", "Most sessions"];

/** Search + three selects. Expertise and availability choices come from the mentors the backend returned. */
export default function MentorFilters({ search, onSearchChange, expertise, onExpertiseChange, availability, onAvailabilityChange, sortBy, onSortChange, expertiseOptions, availabilityOptions, filteredCount, totalCount }) {
  const hasFilters = search || expertise || availability;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <SearchField value={search} onChange={onSearchChange} placeholder="Search by name, company or skill" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[34rem]">
          <SelectField icon={LayoutGrid} label="Expertise" value={expertise} onChange={onExpertiseChange} options={expertiseOptions} allLabel="Expertise: All" />
          <SelectField icon={CalendarCheck} label="Availability" value={availability} onChange={onAvailabilityChange} options={availabilityOptions} allLabel="Availability: All" />
          <SelectField icon={ArrowUpDown} label="Sort" value={sortBy} onChange={onSortChange} options={SORT_OPTIONS} />
        </div>
      </div>
      <div className="flex items-center justify-between px-1 text-xs text-on-surface-variant">
        <span>Showing {filteredCount} of {totalCount} mentors</span>
        {hasFilters && (
          <button type="button" onClick={() => { onSearchChange(""); onExpertiseChange(""); onAvailabilityChange(""); }} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
            <X className="h-3 w-3" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
