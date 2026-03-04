import type { DocumentStatus } from "@/types"

const statusConfig: Record<
  DocumentStatus,
  { label: string; className: string }
> = {
  approved: {
    label: "Approved",
    className:
      "bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-0.5 text-xs font-medium",
  },
  rejected: {
    label: "Rejected",
    className:
      "bg-red-50 text-red-600 border border-red-200 rounded-full px-3 py-0.5 text-xs font-medium",
  },
  error: {
    label: "Error",
    className:
      "bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-3 py-0.5 text-xs font-medium",
  },
}

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const config = statusConfig[status]
  return <span className={config.className}>{config.label}</span>
}
