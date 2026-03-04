import { useState } from "react"
import {
  User,
  Shield,
  Bell,
  Database,
  Save,
  Trash2,
  KeyRound,
  FileImage,
  CalendarRange,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

// ─── Section wrapper ────────────────────────────────────────────────────────
function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card className="shadow-none border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent shrink-0">
            <Icon className="size-4 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-foreground">{title}</CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="pt-5">{children}</CardContent>
    </Card>
  )
}

// ─── Row helper ─────────────────────────────────────────────────────────────
function SettingsRow({
  label,
  description,
  children,
}: {
  label: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export function SettingsPage() {
  // Profile
  const [name, setName] = useState("HR Admin")
  const [email, setEmail] = useState("hr@docverify.com")
  const [role] = useState("Administrator")

  // Verification
  const [allowJpg, setAllowJpg] = useState(true)
  const [allowJpeg, setAllowJpeg] = useState(true)
  const [allowPng, setAllowPng] = useState(true)
  const [yearFrom, setYearFrom] = useState("2020")
  const [yearTo, setYearTo] = useState("2026")
  const [confidence, setConfidence] = useState("80")

  // Notifications
  const [emailNotify, setEmailNotify] = useState(true)
  const [errorAlerts, setErrorAlerts] = useState(true)
  const [weeklyReport, setWeeklyReport] = useState(false)

  // API
  const [apiKey] = useState("dvk_live_•••••••••••••••••••••••••••••")
  const [apiEnv, setApiEnv] = useState("production")

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully.")
  }

  const handleSaveVerification = () => {
    toast.success("Verification settings saved.")
  }

  const handleSaveNotifications = () => {
    toast.success("Notification preferences saved.")
  }

  const handleClearHistory = () => {
    toast.error("All verification history has been cleared.")
  }

  const handleRegenerateKey = () => {
    toast.success("New API key generated. Copy it before leaving this page.")
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your account and application preferences
        </p>
      </div>

      {/* ── Profile ── */}
      <SettingsSection
        icon={User}
        title="Profile"
        description="Your account details and display information"
      >
        {/* Avatar row */}
        <div className="flex items-center gap-4 mb-5">
          <Avatar className="size-14">
            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
              HR
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">{name}</p>
            <Badge variant="secondary" className="mt-1 text-xs">
              {role}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Full Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Role
            </Label>
            <Input value={role} disabled className="h-9 text-sm bg-muted/50 cursor-not-allowed" />
          </div>
        </div>

        <div className="flex justify-end mt-5">
          <Button size="sm" onClick={handleSaveProfile} className="gap-2">
            <Save className="size-3.5" />
            Save Profile
          </Button>
        </div>
      </SettingsSection>

      {/* ── Verification Settings ── */}
      <SettingsSection
        icon={FileImage}
        title="Verification Settings"
        description="Configure OCR behaviour and accepted document formats"
      >
        {/* Accepted file types */}
        <div className="mb-4">
          <p className="text-sm font-medium text-foreground mb-3">Accepted File Types</p>
          <div className="flex flex-col gap-0 divide-y divide-border rounded-lg border border-border overflow-hidden">
            <SettingsRow label="JPG" description="JPEG image format (.jpg)">
              <Switch checked={allowJpg} onCheckedChange={setAllowJpg} />
            </SettingsRow>
            <SettingsRow label="JPEG" description="JPEG image format (.jpeg)">
              <Switch checked={allowJpeg} onCheckedChange={setAllowJpeg} />
            </SettingsRow>
            <SettingsRow label="PNG" description="Portable Network Graphics (.png)">
              <Switch checked={allowPng} onCheckedChange={setAllowPng} />
            </SettingsRow>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Year range */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <CalendarRange className="size-4 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Travel Year Validation Range</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="year-from" className="text-xs text-muted-foreground">From Year</Label>
              <Input
                id="year-from"
                type="number"
                min="2000"
                max="2030"
                value={yearFrom}
                onChange={(e) => setYearFrom(e.target.value)}
                className="h-9 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="year-to" className="text-xs text-muted-foreground">To Year</Label>
              <Input
                id="year-to"
                type="number"
                min="2000"
                max="2030"
                value={yearTo}
                onChange={(e) => setYearTo(e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* OCR confidence */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-foreground">OCR Confidence Threshold</p>
            <Badge variant="outline" className="text-xs font-mono">
              {confidence}%
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Documents scoring below this threshold will be flagged as errors.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-8">0%</span>
            <input
              type="range"
              min="0"
              max="100"
              value={confidence}
              onChange={(e) => setConfidence(e.target.value)}
              className="flex-1 accent-primary h-1.5 rounded-full cursor-pointer"
            />
            <span className="text-xs text-muted-foreground w-10 text-right">100%</span>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button size="sm" onClick={handleSaveVerification} className="gap-2">
            <Save className="size-3.5" />
            Save Settings
          </Button>
        </div>
      </SettingsSection>

      {/* ── Notifications ── */}
      <SettingsSection
        icon={Bell}
        title="Notifications"
        description="Choose when and how you receive alerts"
      >
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border overflow-hidden">
          <SettingsRow
            label="Email Notifications"
            description="Receive verification results via email"
          >
            <Switch checked={emailNotify} onCheckedChange={setEmailNotify} />
          </SettingsRow>
          <SettingsRow
            label="Error Alerts"
            description="Get notified immediately when a document fails verification"
          >
            <Switch checked={errorAlerts} onCheckedChange={setErrorAlerts} />
          </SettingsRow>
          <SettingsRow
            label="Weekly Summary Report"
            description="A digest of weekly document processing activity"
          >
            <Switch checked={weeklyReport} onCheckedChange={setWeeklyReport} />
          </SettingsRow>
        </div>

        <div className="flex justify-end mt-5">
          <Button size="sm" onClick={handleSaveNotifications} className="gap-2">
            <Save className="size-3.5" />
            Save Preferences
          </Button>
        </div>
      </SettingsSection>

      {/* ── API Configuration ── */}
      <SettingsSection
        icon={KeyRound}
        title="API Configuration"
        description="Manage your OCR service integration and credentials"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Environment
            </Label>
            <Select value={apiEnv} onValueChange={setApiEnv}>
              <SelectTrigger className="h-9 text-sm w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="production">Production</SelectItem>
                <SelectItem value="staging">Staging</SelectItem>
                <SelectItem value="development">Development</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              API Key
            </Label>
            <div className="flex items-center gap-2">
              <Input
                value={apiKey}
                readOnly
                className="h-9 text-sm font-mono bg-muted/50 flex-1 cursor-default"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleRegenerateKey}
                className="gap-1.5 shrink-0"
              >
                <ChevronRight className="size-3.5" />
                Regenerate
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Keep your API key private. Regenerating will invalidate the current key.
            </p>
          </div>
        </div>
      </SettingsSection>

      {/* ── Data & Privacy ── */}
      <SettingsSection
        icon={Database}
        title="Data & Privacy"
        description="Manage stored verification records and application data"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/30">
            <div>
              <p className="text-sm font-medium text-foreground">Verification History</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Permanently delete all processed document records
              </p>
            </div>
            <Button
              size="sm"
              variant="destructive"
              onClick={handleClearHistory}
              className="gap-2 shrink-0"
            >
              <Trash2 className="size-3.5" />
              Clear History
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/30">
            <div>
              <p className="text-sm font-medium text-foreground">Export Data</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Download all records as a CSV file
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.success("Export started. Check your downloads.")}
              className="gap-2 shrink-0"
            >
              <Shield className="size-3.5" />
              Export CSV
            </Button>
          </div>
        </div>
      </SettingsSection>
    </div>
  )
}
