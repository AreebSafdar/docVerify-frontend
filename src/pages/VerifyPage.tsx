import { useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DropZone } from "@/components/verify/DropZone"
import { VerificationResult } from "@/components/verify/VerificationResult"
import { verifyDocument } from "@/services/verificationService"
import type { VerificationResult as VerificationResultType } from "@/types"

export function VerifyPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerificationResultType | null>(null)

  const handleProcess = async () => {
    if (!file) return
    setLoading(true)
    setResult(null)
    try {
      const res = await verifyDocument(file)
      setResult(res)
    } catch {
      setResult({
        status: "error",
        errorMessage: "Image quality too low or unreadable. Please upload a clearer image.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFile(null)
    setResult(null)
    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Verify Documents</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Upload travel documents for automated OCR verification
        </p>
      </div>

      {!result ? (
        <Card className="shadow-none border-border">
          <div className="p-6 flex flex-col gap-5">
            <DropZone
              onFileSelect={setFile}
              selectedFile={file}
              onClear={handleReset}
              disabled={loading}
            />

            {file && !loading && (
              <Button
                onClick={handleProcess}
                size="lg"
                className="self-start"
              >
                Process Document
              </Button>
            )}

            {loading && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground py-2">
                <Loader2 className="size-5 animate-spin text-primary" />
                <span>Extracting text and validating document…</span>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">
            Verification Result
          </h2>
          <VerificationResult result={result} onReset={handleReset} />
        </div>
      )}
    </div>
  )
}
