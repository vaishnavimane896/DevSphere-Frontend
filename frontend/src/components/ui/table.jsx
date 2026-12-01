import * as React from "react";
import { cn } from "../../utils/cn";

const Table = React.forwardRef(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-x-auto"><table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props} /></div>
));
Table.displayName = "Table";
const TableHeader = React.forwardRef(({ className, ...props }, ref) => <thead ref={ref} className={cn("bg-primary-fixed/40 [&_tr]:border-b", className)} {...props} />);
TableHeader.displayName = "TableHeader";
const TableBody = React.forwardRef(({ className, ...props }, ref) => <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />);
TableBody.displayName = "TableBody";
const TableRow = React.forwardRef(({ className, ...props }, ref) => <tr ref={ref} className={cn("border-b border-outline-variant/40 transition-colors hover:bg-primary-fixed/30", className)} {...props} />);
TableRow.displayName = "TableRow";
const TableHead = React.forwardRef(({ className, ...props }, ref) => <th ref={ref} className={cn("h-11 whitespace-nowrap px-4 text-left align-middle text-[11px] font-bold uppercase tracking-wider text-on-surface-variant", className)} {...props} />);
TableHead.displayName = "TableHead";
const TableCell = React.forwardRef(({ className, ...props }, ref) => <td ref={ref} className={cn("px-4 py-3 align-middle", className)} {...props} />);
TableCell.displayName = "TableCell";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
