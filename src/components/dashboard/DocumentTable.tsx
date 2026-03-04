import { Clock, ChevronRight } from "lucide-react"
import {
  Table as TableComponent,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StatusBadge } from "./StatusBadge"
import type { DocumentRecord } from "@/types"

interface DocumentTableProps {
  records: DocumentRecord[]
}

export function DocumentTable({ records }: DocumentTableProps) {
  return (
    <TableComponent>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-4">
            Employee
          </TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Document
          </TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Travel Date
          </TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Submitted
          </TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Status
          </TableHead>
          <TableHead className="w-8" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((record) => (
          <TableRow
            key={record.id}
            className="border-border hover:bg-muted/40 cursor-pointer"
          >
            <TableCell className="pl-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback
                    className="text-white text-xs font-semibold"
                    style={{ backgroundColor: record.employee.color }}
                  >
                    {record.employee.initials}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-sm text-foreground">
                  {record.employee.name}
                </span>
              </div>
            </TableCell>
            <TableCell className="text-sm text-muted-foreground font-mono">
              {record.documentName}
            </TableCell>
            <TableCell>
              {record.travelDate ? (
                <span
                  className={`text-sm font-medium ${
                    record.status === "rejected"
                      ? "text-red-500"
                      : "text-foreground"
                  }`}
                >
                  {record.travelDate}
                </span>
              ) : (
                <span className="text-muted-foreground text-sm">—</span>
              )}
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="size-3.5 shrink-0" />
                {record.submittedDate}
              </div>
            </TableCell>
            <TableCell>
              <StatusBadge status={record.status} />
            </TableCell>
            <TableCell>
              <ChevronRight className="size-4 text-muted-foreground" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableComponent>
  )
}
