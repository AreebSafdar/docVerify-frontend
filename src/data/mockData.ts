import type { DocumentRecord } from "@/types";

export const mockDocuments: DocumentRecord[] = [
  {
    id: "1",
    employee: { name: "Ahmed Al-Rashid", initials: "AA", color: "#6366f1" },
    documentName: "boarding_pass_ahmed.jpg",
    travelDate: "12/08/2025",
    submittedDate: "2025-02-28",
    status: "approved",
  },
  {
    id: "2",
    employee: { name: "Sara Mohammed", initials: "SM", color: "#ec4899" },
    documentName: "flight_ticket_sara.png",
    travelDate: "15/03/2024",
    submittedDate: "2025-02-27",
    status: "rejected",
  },
  {
    id: "3",
    employee: { name: "John Smith", initials: "JS", color: "#14b8a6" },
    documentName: "boarding_pass_john.jpg",
    travelDate: null,
    submittedDate: "2025-02-26",
    status: "error",
  },
  {
    id: "4",
    employee: { name: "Fatima Hassan", initials: "FH", color: "#f97316" },
    documentName: "ticket_fatima.jpg",
    travelDate: "22/06/2025",
    submittedDate: "2025-02-25",
    status: "approved",
  },
  {
    id: "5",
    employee: { name: "Ali Omar", initials: "AO", color: "#8b5cf6" },
    documentName: "boarding_ali.png",
    travelDate: "08/11/2025",
    submittedDate: "2025-02-24",
    status: "approved",
  },
  {
    id: "6",
    employee: { name: "Maria Garcia", initials: "MG", color: "#ef4444" },
    documentName: "flight_maria.jpg",
    travelDate: "03/09/2024",
    submittedDate: "2025-02-23",
    status: "rejected",
  },
  {
    id: "7",
    employee: { name: "David Chen", initials: "DC", color: "#0ea5e9" },
    documentName: "pass_david.png",
    travelDate: "19/01/2025",
    submittedDate: "2025-02-22",
    status: "approved",
  },
  {
    id: "8",
    employee: { name: "Nour Khalil", initials: "NK", color: "#22c55e" },
    documentName: "ticket_nour.jpg",
    travelDate: null,
    submittedDate: "2025-02-21",
    status: "error",
  },
];

export const dashboardStats = {
  totalProcessed: 8,
  approved: 4,
  rejected: 2,
  errors: 2,
};
