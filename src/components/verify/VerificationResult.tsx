import {
  CheckCircle,
  XCircle,
  AlertCircle,
  User,
  Plane,
  Calendar,
  RotateCcw,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { VerificationResult as VerificationResultType } from "@/types"

interface VerificationResultProps {
  result: VerificationResultType
  onReset: () => void
}

const statusConfig = {
  valid: {
    icon: CheckCircle,
    label: "Valid",
    description: "Document approved for 2025.",
    className: "text-green-600",
    bgClassName: "bg-green-50 border-green-200",
    badgeClassName: "bg-green-50 text-green-700 border border-green-200",
  },
  invalid: {
    icon: XCircle,
    label: "Invalid",
    description: "Document rejected.",
    className: "text-red-500",
    bgClassName: "bg-red-50 border-red-200",
    badgeClassName: "bg-red-50 text-red-600 border border-red-200",
  },
  error: {
    icon: AlertCircle,
    label: "Error",
    description: "Processing failed.",
    className: "text-amber-500",
    bgClassName: "bg-amber-50 border-amber-200",
    badgeClassName: "bg-amber-50 text-amber-700 border border-amber-200",
  },
}

export function VerificationResult({
  result,
  onReset,
}: VerificationResultProps) {
  const config = statusConfig[result.status]
  const Icon = config.icon

  return (
    <div className="flex flex-col gap-4">
      {/* Extracted Data */}
      <Card className="shadow-none border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            Extracted Data
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <DataRow
            icon={<User className="size-4 text-muted-foreground" />}
            label="Passenger Name"
            value={result.passengerName ?? "—"}
          />
          <Separator />
          <DataRow
            icon={<Plane className="size-4 text-muted-foreground" />}
            label="Flight Number"
            value={result.flightNumber ?? "—"}
          />
          <Separator />
          <DataRow
            icon={
              <Calendar
                className={`size-4 ${
                  result.status === "invalid"
                    ? "text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            }
            label="Travel Date"
            value={
              result.travelDate ? (
                <span
                  className={
                    result.status === "invalid"
                      ? "text-red-500 font-semibold"
                      : "text-foreground"
                  }
                >
                  {result.travelDate}
                </span>
              ) : (
                <span className="text-muted-foreground">—</span>
              )
            }
          />
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card
        className={`shadow-none border ${config.bgClassName}`}
      >
        <CardContent className="pt-5">
          <div className="flex items-start gap-3">
            <Icon className={`size-6 mt-0.5 shrink-0 ${config.className}`} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-foreground">
                  Verification Status
                </span>
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${config.badgeClassName}`}
                >
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {result.errorMessage ?? config.description}
              </p>
              {result.status === "invalid" && result.extractedYear && (
                <p className="text-xs text-red-400 mt-1">
                  Document year: {result.extractedYear} — Expected: 2025
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reset */}
      <Button
        variant="outline"
        onClick={onReset}
        className="flex items-center gap-2 w-fit"
      >
        <RotateCcw className="size-4" />
        Upload another document
      </Button>
    </div>
  )
}

interface DataRowProps {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
}

function DataRow({ icon, label, value }: DataRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground min-w-0">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-sm font-medium text-foreground text-right">
        {value}
      </span>
    </div>
  )
}
