/**
 * Verification Service
 * In POC mode this uses mock logic locally.
 * When backend is ready, replace simulateVerification with a real API call.
 */
import type { VerificationResult } from "@/types"

// Date patterns to extract travel dates
const DATE_PATTERNS = [
  /\b(\d{2})\/(\d{2})\/(\d{4})\b/g, // DD/MM/YYYY or MM/DD/YYYY
  /\b(\d{4})-(\d{2})-(\d{2})\b/g,   // YYYY-MM-DD
  /\b(\d{2})-(\d{2})-(\d{4})\b/g,   // DD-MM-YYYY
]

function extractYear(text: string): { date: string; year: number } | null {
  for (const pattern of DATE_PATTERNS) {
    const matches = [...text.matchAll(pattern)]
    for (const match of matches) {
      const full = match[0]
      // Find 4-digit year in the match
      const yearMatch = full.match(/\d{4}/)
      if (yearMatch) {
        return { date: full, year: parseInt(yearMatch[0], 10) }
      }
    }
  }
  return null
}

/**
 * POC: Simulates OCR verification locally.
 * Replace with: return await fetch('/api/verify', { method: 'POST', body: formData }).then(r => r.json())
 */
export async function verifyDocument(file: File): Promise<VerificationResult> {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Mock OCR: randomly pick a scenario based on file name hash
  const name = file.name.toLowerCase()
  const seed = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
  const scenario = seed % 4

  if (scenario === 0) {
    // Valid 2025 document
    return {
      passengerName: "Ahmed Al-Rashid",
      flightNumber: "EK-202",
      travelDate: "12/08/2025",
      extractedYear: 2025,
      status: "valid",
    }
  } else if (scenario === 1) {
    // Invalid: 2024 date
    return {
      passengerName: "Sara Mohammed",
      flightNumber: "FZ-891",
      travelDate: "15/03/2024",
      extractedYear: 2024,
      status: "invalid",
      errorMessage: "Date belongs to previous year (2024). Only 2025 documents are accepted.",
    }
  } else if (scenario === 2) {
    // Error: no date found
    return {
      passengerName: "John Smith",
      flightNumber: "QR-415",
      travelDate: undefined,
      status: "error",
      errorMessage: "Date not detected. Please ensure the document is clear and legible.",
    }
  } else {
    // Another valid document
    return {
      passengerName: "Fatima Hassan",
      flightNumber: "SV-110",
      travelDate: "22/06/2025",
      extractedYear: 2025,
      status: "valid",
    }
  }
}

export { extractYear }
