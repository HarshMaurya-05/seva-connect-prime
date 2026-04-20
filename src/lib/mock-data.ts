// Centralized mock data + types for SevaSync demo
export type Role = "admin" | "coordinator" | "volunteer";

export type Priority = "low" | "medium" | "high" | "critical";
export type RequestStatus = "new" | "processing" | "assigned" | "in_progress" | "completed" | "escalated";
export type TaskStatus = "pending" | "accepted" | "in_progress" | "completed" | "escalated";
export type ProofStatus = "pending" | "approved" | "rejected";

export interface SevaRequest {
  id: string;
  title: string;
  category: "food" | "medical" | "shelter" | "education" | "rescue" | "supplies";
  description: string;
  pincode: string;
  city: string;
  lng: number;
  lat: number;
  priority: Priority;
  trustScore: number; // 0-100
  status: RequestStatus;
  createdAt: string;
  cluster?: string;
  requester: string;
  beneficiaries: number;
}

export interface Volunteer {
  id: string;
  name: string;
  avatar: string;
  rating: number; // 1-5
  reliability: number; // 0-100
  trustScore: number; // 0-100
  skills: string[];
  availability: "available" | "busy" | "offline";
  pincode: string;
  completedTasks: number;
  rank: number;
}

export interface Task {
  id: string;
  requestId: string;
  title: string;
  volunteerId: string | null;
  status: TaskStatus;
  priority: Priority;
  dueAt: string;
  proofStatus: ProofStatus;
  escalated: boolean;
  timeline: { ts: string; label: string; actor: string }[];
}

export interface Feedback {
  id: string;
  taskId: string;
  rating: number;
  text: string;
  tags: string[];
  sentiment: "positive" | "neutral" | "negative";
  issues: string[];
}

export const requests: SevaRequest[] = [
  { id: "REQ-2041", title: "Emergency food packets for displaced families", category: "food", description: "120 families displaced after flash flood need ready-to-eat meals and drinking water for 48 hours.", pincode: "400001", city: "Mumbai", lng: 72.8347, lat: 18.9388, priority: "critical", trustScore: 92, status: "assigned", createdAt: "2026-04-19T09:12:00Z", cluster: "MUM-FLOOD-A", requester: "Helping Hands NGO", beneficiaries: 480 },
  { id: "REQ-2042", title: "Medical supplies for elderly shelter", category: "medical", description: "Insulin, BP medication, basic first aid for 40 senior residents.", pincode: "560001", city: "Bengaluru", lng: 77.5946, lat: 12.9716, priority: "high", trustScore: 88, status: "in_progress", createdAt: "2026-04-19T08:40:00Z", requester: "Silver Years Trust", beneficiaries: 40 },
  { id: "REQ-2043", title: "School supplies for migrant children", category: "education", description: "Notebooks, pencils, basic stationery for 75 students.", pincode: "110001", city: "New Delhi", lng: 77.2090, lat: 28.6139, priority: "medium", trustScore: 81, status: "new", createdAt: "2026-04-19T07:15:00Z", requester: "Vidya Foundation", beneficiaries: 75 },
  { id: "REQ-2044", title: "Temporary shelter blankets", category: "shelter", description: "200 thermal blankets needed before sundown.", pincode: "700001", city: "Kolkata", lng: 88.3639, lat: 22.5726, priority: "high", trustScore: 76, status: "processing", createdAt: "2026-04-19T06:50:00Z", requester: "City Relief", beneficiaries: 200 },
  { id: "REQ-2045", title: "Rescue assistance — stranded workers", category: "rescue", description: "12 daily-wage workers stranded near construction site, need transport and food.", pincode: "600001", city: "Chennai", lng: 80.2707, lat: 13.0827, priority: "critical", trustScore: 95, status: "escalated", createdAt: "2026-04-19T05:20:00Z", cluster: "CHN-RESCUE", requester: "Local Volunteer", beneficiaries: 12 },
  { id: "REQ-2046", title: "Hygiene kits distribution", category: "supplies", description: "Soap, sanitary pads, toothpaste for 150 women.", pincode: "500001", city: "Hyderabad", lng: 78.4867, lat: 17.3850, priority: "medium", trustScore: 84, status: "completed", createdAt: "2026-04-18T14:00:00Z", requester: "Sakhi Network", beneficiaries: 150 },
  { id: "REQ-2047", title: "Drinking water tankers", category: "supplies", description: "Two 5000L tankers for 3 days in low-pressure zone.", pincode: "411001", city: "Pune", lng: 73.8567, lat: 18.5204, priority: "high", trustScore: 79, status: "assigned", createdAt: "2026-04-19T10:01:00Z", requester: "Ward Committee", beneficiaries: 600 },
  { id: "REQ-2048", title: "Tutoring volunteers needed", category: "education", description: "Weekend math tutors for grade 7-9 students.", pincode: "380001", city: "Ahmedabad", lng: 72.5714, lat: 23.0225, priority: "low", trustScore: 90, status: "new", createdAt: "2026-04-19T11:30:00Z", requester: "Saraswati School", beneficiaries: 32 },
  { id: "REQ-2049", title: "Hot meal service at night shelter", category: "food", description: "Daily 80 hot meals for one week.", pincode: "302001", city: "Jaipur", lng: 75.7873, lat: 26.9124, priority: "medium", trustScore: 86, status: "in_progress", createdAt: "2026-04-19T04:10:00Z", requester: "Anna Daan", beneficiaries: 80 },
  { id: "REQ-2050", title: "Suspicious bulk request — under review", category: "supplies", description: "Large request from new account, flagged by trust engine.", pincode: "400002", city: "Mumbai", lng: 72.8347, lat: 18.9488, priority: "low", trustScore: 32, status: "processing", createdAt: "2026-04-19T11:55:00Z", cluster: "MUM-FLOOD-A", requester: "Unverified Account", beneficiaries: 1000 },
];

export const volunteers: Volunteer[] = [
  { id: "VOL-001", name: "Aarav Mehta", avatar: "AM", rating: 4.9, reliability: 96, trustScore: 94, skills: ["First Aid", "Logistics"], availability: "available", pincode: "400001", completedTasks: 142, rank: 1 },
  { id: "VOL-002", name: "Priya Sharma", avatar: "PS", rating: 4.8, reliability: 92, trustScore: 91, skills: ["Medical", "Translation"], availability: "busy", pincode: "560001", completedTasks: 118, rank: 2 },
  { id: "VOL-003", name: "Rohan Iyer", avatar: "RI", rating: 4.7, reliability: 89, trustScore: 88, skills: ["Driving", "Rescue"], availability: "available", pincode: "600001", completedTasks: 97, rank: 3 },
  { id: "VOL-004", name: "Anika Verma", avatar: "AV", rating: 4.6, reliability: 87, trustScore: 85, skills: ["Teaching", "Counseling"], availability: "available", pincode: "110001", completedTasks: 84, rank: 4 },
  { id: "VOL-005", name: "Kabir Singh", avatar: "KS", rating: 4.5, reliability: 84, trustScore: 82, skills: ["Logistics", "Cooking"], availability: "offline", pincode: "700001", completedTasks: 73, rank: 5 },
  { id: "VOL-006", name: "Meera Nair", avatar: "MN", rating: 4.4, reliability: 81, trustScore: 80, skills: ["Medical"], availability: "available", pincode: "500001", completedTasks: 61, rank: 6 },
  { id: "VOL-007", name: "Devansh Kapoor", avatar: "DK", rating: 4.3, reliability: 78, trustScore: 76, skills: ["Driving"], availability: "busy", pincode: "411001", completedTasks: 52, rank: 7 },
  { id: "VOL-008", name: "Isha Reddy", avatar: "IR", rating: 4.2, reliability: 75, trustScore: 74, skills: ["Teaching"], availability: "available", pincode: "380001", completedTasks: 44, rank: 8 },
];

export const tasks: Task[] = [
  { id: "TSK-9001", requestId: "REQ-2041", title: "Deliver food packets — Worli zone", volunteerId: "VOL-001", status: "in_progress", priority: "critical", dueAt: "2026-04-19T16:00:00Z", proofStatus: "pending", escalated: false,
    timeline: [
      { ts: "09:14", label: "Request matched", actor: "AI Matcher" },
      { ts: "09:18", label: "Accepted by Aarav Mehta", actor: "VOL-001" },
      { ts: "10:02", label: "En route to pickup", actor: "VOL-001" },
    ] },
  { id: "TSK-9002", requestId: "REQ-2042", title: "Medical supply drop", volunteerId: "VOL-002", status: "accepted", priority: "high", dueAt: "2026-04-19T18:30:00Z", proofStatus: "pending", escalated: false,
    timeline: [
      { ts: "08:42", label: "Auto-assigned", actor: "AI Matcher" },
      { ts: "08:55", label: "Accepted", actor: "VOL-002" },
    ] },
  { id: "TSK-9003", requestId: "REQ-2045", title: "Rescue & transport workers", volunteerId: "VOL-003", status: "escalated", priority: "critical", dueAt: "2026-04-19T12:00:00Z", proofStatus: "pending", escalated: true,
    timeline: [
      { ts: "05:22", label: "Created", actor: "System" },
      { ts: "05:40", label: "Escalated — no acceptance in 18m", actor: "Auto-Escalator" },
      { ts: "06:01", label: "Coordinator override", actor: "Admin" },
    ] },
  { id: "TSK-9004", requestId: "REQ-2046", title: "Hygiene kit distribution", volunteerId: "VOL-006", status: "completed", priority: "medium", dueAt: "2026-04-18T17:00:00Z", proofStatus: "approved", escalated: false,
    timeline: [
      { ts: "14:05", label: "Accepted", actor: "VOL-006" },
      { ts: "16:40", label: "Proof submitted", actor: "VOL-006" },
      { ts: "16:55", label: "Verified", actor: "Coordinator" },
    ] },
  { id: "TSK-9005", requestId: "REQ-2047", title: "Coordinate water tankers", volunteerId: null, status: "pending", priority: "high", dueAt: "2026-04-19T20:00:00Z", proofStatus: "pending", escalated: false,
    timeline: [{ ts: "10:03", label: "Awaiting volunteer", actor: "System" }] },
  { id: "TSK-9006", requestId: "REQ-2049", title: "Hot meal service — Jaipur", volunteerId: "VOL-005", status: "in_progress", priority: "medium", dueAt: "2026-04-19T21:00:00Z", proofStatus: "pending", escalated: false,
    timeline: [
      { ts: "04:15", label: "Accepted", actor: "VOL-005" },
      { ts: "07:30", label: "Service started", actor: "VOL-005" },
    ] },
];

export const feedback: Feedback[] = [
  { id: "FB-1", taskId: "TSK-9004", rating: 5, text: "Volunteer was punctual, kind and well-prepared. Distribution was smooth.", tags: ["helpful", "punctual"], sentiment: "positive", issues: [] },
  { id: "FB-2", taskId: "TSK-9001", rating: 4, text: "Arrived a bit late but handled the situation well.", tags: ["late", "helpful"], sentiment: "positive", issues: ["Slight delay in arrival"] },
];

export const activity = [
  { id: 1, ts: "2m ago", title: "Aarav Mehta accepted TSK-9001", type: "accept" as const },
  { id: 2, ts: "8m ago", title: "TSK-9003 escalated — no response in 18m", type: "escalate" as const },
  { id: 3, ts: "14m ago", title: "Proof approved for TSK-9004", type: "approve" as const },
  { id: 4, ts: "22m ago", title: "REQ-2050 flagged by trust engine", type: "flag" as const },
  { id: 5, ts: "31m ago", title: "REQ-2047 created — Pune", type: "create" as const },
  { id: 6, ts: "44m ago", title: "Priya Sharma rated 4.8★", type: "rating" as const },
];

export const requestsTrend = [
  { day: "Mon", requests: 42, completed: 31 },
  { day: "Tue", requests: 51, completed: 39 },
  { day: "Wed", requests: 47, completed: 41 },
  { day: "Thu", requests: 63, completed: 48 },
  { day: "Fri", requests: 58, completed: 52 },
  { day: "Sat", requests: 71, completed: 60 },
  { day: "Sun", requests: 68, completed: 63 },
];

export const responseTime = [
  { hour: "00", min: 14 }, { hour: "04", min: 11 }, { hour: "08", min: 9 },
  { hour: "12", min: 7 }, { hour: "16", min: 8 }, { hour: "20", min: 12 },
];

export const categoryMix = [
  { name: "Food", value: 34 },
  { name: "Medical", value: 22 },
  { name: "Shelter", value: 14 },
  { name: "Education", value: 12 },
  { name: "Rescue", value: 9 },
  { name: "Supplies", value: 9 },
];
