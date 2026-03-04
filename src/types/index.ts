export type DocumentStatus = "approved" | "rejected" | "error";
export type FilterTab = "all" | "valid" | "invalid" | "error";

export interface EmployeeInfo {
  name: string;
  initials: string;
  color: string;
}

export interface DocumentRecord {
  id: string;
  employee: EmployeeInfo;
  documentName: string;
  travelDate: string | null;
  submittedDate: string;
  status: DocumentStatus;
}

export interface VerificationResult {
  passengerName?: string;
  flightNumber?: string;
  travelDate?: string;
  extractedYear?: number;
  status: "valid" | "invalid" | "error";
  errorMessage?: string;
}
