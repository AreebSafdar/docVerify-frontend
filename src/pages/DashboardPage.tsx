import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  TrendingUp,
  FileCheck,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { StatsCard } from "@/components/dashboard/StatsCard"
import { DocumentTable } from "@/components/dashboard/DocumentTable"
import { dashboardStats, mockDocuments } from "@/data/mockData"
import type { FilterTab } from "@/types"

const filterTabs: { label: string; value: FilterTab }[] = [
  { label: "All", value: "all" },
  { label: "Valid", value: "valid" },
  { label: "Invalid", value: "invalid" },
  { label: "Error", value: "error" },
]

export function DashboardPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all")

  const filtered = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.employee.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.documentName.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "valid" && doc.status === "approved") ||
      (activeFilter === "invalid" && doc.status === "rejected") ||
      (activeFilter === "error" && doc.status === "error")

    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Overview of document verification activity
          </p>
        </div>
        <Button
          onClick={() => navigate("/verify")}
          className="flex items-center gap-2"
        >
          <FileText className="size-4" />
          Verify New
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          label="Total Processed"
          value={dashboardStats.totalProcessed}
          iconBg="#eff6ff"
          icon={<TrendingUp className="size-5 text-blue-600" />}
        />
        <StatsCard
          label="Approved"
          value={dashboardStats.approved}
          iconBg="#f0fdf4"
          icon={<FileCheck className="size-5 text-green-600" />}
        />
        <StatsCard
          label="Rejected"
          value={dashboardStats.rejected}
          iconBg="#fef2f2"
          icon={<XCircle className="size-5 text-red-500" />}
        />
        <StatsCard
          label="Errors"
          value={dashboardStats.errors}
          iconBg="#fffbeb"
          icon={<AlertTriangle className="size-5 text-amber-500" />}
        />
      </div>

      {/* Document table card */}
      <Card className="shadow-none border-border overflow-hidden">
        {/* Search + filters */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background border-border text-sm h-9"
            />
          </div>
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            <Filter className="size-4 text-muted-foreground mx-1" />
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  activeFilter === tab.value
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {filtered.length > 0 ? (
          <DocumentTable records={filtered} />
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Search className="size-8 mb-2 opacity-40" />
            <p className="text-sm">No documents match your search.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
