import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardProps {
  label: string
  value: number
  icon: ReactNode
  iconBg: string
}

export function StatsCard({ label, value, icon, iconBg }: StatsCardProps) {
  return (
    <Card className="flex-1 min-w-0 shadow-none border-border">
      <CardContent className="flex items-center justify-between p-5">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {label}
          </span>
          <span className="text-3xl font-bold text-foreground">{value}</span>
        </div>
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
      </CardContent>
    </Card>
  )
}
