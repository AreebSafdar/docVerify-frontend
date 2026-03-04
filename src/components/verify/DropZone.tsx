import { useCallback, useState, useRef } from "react"
import { Upload, X, FileImage } from "lucide-react"

interface DropZoneProps {
  onFileSelect: (file: File) => void
  selectedFile: File | null
  onClear: () => void
  disabled?: boolean
}

export function DropZone({
  onFileSelect,
  selectedFile,
  onClear,
  disabled = false,
}: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (file: File) => {
      const allowed = ["image/jpeg", "image/jpg", "image/png"]
      if (!allowed.includes(file.type)) return
      onFileSelect(file)
    },
    [onFileSelect]
  )

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => setIsDragging(false)

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const preview = selectedFile ? URL.createObjectURL(selectedFile) : null

  if (selectedFile && preview) {
    return (
      <div className="relative rounded-xl border-2 border-dashed border-border bg-muted/30 overflow-hidden">
        <div className="flex flex-col items-center gap-4 p-8">
          <div className="relative w-full max-w-xs">
            <img
              src={preview}
              alt="Document preview"
              className="w-full h-48 object-contain rounded-lg border border-border bg-white"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileImage className="size-4" />
            <span className="font-medium text-foreground">
              {selectedFile.name}
            </span>
            <span className="text-xs">
              ({(selectedFile.size / 1024).toFixed(1)} KB)
            </span>
          </div>
          <button
            onClick={onClear}
            disabled={disabled}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
          >
            <X className="size-3.5" />
            Remove file
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      onDragOver={disabled ? undefined : onDragOver}
      onDragLeave={disabled ? undefined : onDragLeave}
      onDrop={disabled ? undefined : onDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      className={`flex flex-col items-center justify-center gap-4 min-h-56 rounded-xl border-2 border-dashed cursor-pointer select-none transition-colors ${
        isDragging
          ? "border-primary bg-accent"
          : "border-border bg-muted/20 hover:border-primary/50 hover:bg-accent/50"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent">
        <Upload className="size-6 text-primary" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-foreground text-sm">
          Upload Travel Documents
        </p>
        <p className="text-muted-foreground text-sm mt-1">
          Drag &amp; drop boarding passes or flight tickets, or click to browse
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          JPG, JPEG, PNG supported
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        className="hidden"
        onChange={onChange}
      />
    </div>
  )
}
