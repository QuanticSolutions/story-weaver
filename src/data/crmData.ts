export type CRMRole = "project_manager" | "salesperson" | "production" | "admin";

export interface CRMUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: CRMRole;
  avatar: string;
  phone: string;
  department: string;
  joinedDate: string;
  activeProjects?: number;
  activeLeads?: number;
  activeTasks?: number;
}

export interface ChatMessage {
  from: "visitor" | "staff";
  staffName?: string;
  message: string;
  time: string;
  date: string;
}

export interface Lead {
  id: string;
  projectId: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  serviceInterest: string[];
  status: "New Lead" | "Contacted" | "Qualified" | "Closed Won" | "Closed Lost";
  assignedTo: string | null;
  notes: string;
  createdAt: string;
  lastContact: string | null;
  ipAddress: string;
  location: string;
  chatHistory: ChatMessage[];
}

export interface Stage {
  name: string;
  status: "Not Started" | "In Progress" | "On Hold (Client)" | "On Hold (Company)" | "Completed";
  assignedTo: string | null;
  submittedAt: string | null;
  approvedAt: string | null;
  notes: string;
}

export interface Invoice {
  id: string;
  description: string;
  amount: number;
  status: "Paid" | "Pending" | "Unpaid";
  date: string;
  method: string;
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  status: "Not Started" | "In Progress" | "On Hold" | "Submitted" | "Completed";
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  projectId?: string;
  bookTitle?: string;
  submittedNotes?: string;
}

export interface InternalNote {
  author: string;
  note: string;
  date: string;
}

export interface ProjectMessage {
  id: number;
  from: string;
  role: string;
  avatar: string;
  message: string;
  date: string;
  time: string;
  fromClient: boolean;
}

export interface Project {
  id: string;
  clientName: string;
  clientEmail: string;
  clientId: string;
  bookTitle: string;
  genre: string;
  assignedManager: string;
  assignedProduction: string[];
  startDate: string;
  estimatedCompletion: string;
  totalValue: number;
  amountPaid: number;
  outstanding: number;
  health: "On Track" | "Needs Attention" | "Overdue" | "Completed";
  stages: Stage[];
  invoices: Invoice[];
  ndaSigned: boolean;
  ndaSignedAt: string | null;
  ndaSignedBy: string | null;
  contractSigned: boolean;
  contractSignedAt: string | null;
  contractSignedBy: string | null;
  tasks: Task[];
  internalNotes: InternalNote[];
  messages?: ProjectMessage[];
}

export interface Chat {
  id: string;
  leadId: string | null;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  ipAddress: string;
  location: string;
  startedAt: string;
  status: "Active" | "Waiting" | "Closed";
  assignedStaff: string | null;
  unread: number;
  messages: ChatMessage[];
}

export interface Notification {
  id: number;
  type: "new_lead" | "new_chat" | "task" | "stage" | "payment" | "visitor" | "contract";
  message: string;
  time: string;
  date: string;
  read: boolean;
  targetRole: CRMRole[];
  link?: string;
}

// Demo users/leads/projects were removed: all CRM data now comes from Supabase.

export const NDA_TEMPLATE = `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into on {{DATE}} between American Writers Hub ("Company") and {{CLIENT_NAME}} ("Client") for Project {{PROJECT_ID}} — "{{BOOK_TITLE}}" ({{GENRE}}).

1. CONFIDENTIAL INFORMATION
The Company agrees to treat all manuscript material, ideas, characters, plotlines, and any other intellectual property shared by the Client as strictly confidential.

2. NON-DISCLOSURE
The Company shall not disclose any confidential information to any third party without prior written consent from the Client, except to staff members directly working on the Project.

3. OWNERSHIP
All intellectual property rights related to the Client's manuscript and book remain the sole property of the Client. The Company claims no ownership over the creative work.

4. STAFF CONFIDENTIALITY
All Company staff working on this Project have signed individual NDAs aligned with this Agreement.

5. TERM
This Agreement remains in effect indefinitely, surviving termination of any service contract.

6. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Texas, United States.

SIGNED ELECTRONICALLY BY: {{SIGNATURE}}
Date: {{DATE}}
Project ID: {{PROJECT_ID}}`;

export const SERVICE_AGREEMENT_TEMPLATE = `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into on {{DATE}} between American Writers Hub ("Company") and {{CLIENT_NAME}} ("Client") for Project {{PROJECT_ID}} — "{{BOOK_TITLE}}" ({{GENRE}}).

1. SCOPE OF SERVICES
The Company agrees to provide the following services:
- {{SERVICES_LIST}}

2. ESTIMATED COMPLETION
{{ESTIMATED_COMPLETION}}

3. CLIENT RESPONSIBILITIES
The Client agrees to provide timely feedback, approvals, and any required materials during each stage.

4. REVISIONS
Each stage includes up to 2 rounds of revisions. Additional revisions may incur extra fees.

5. PAYMENT TERMS
Payment is structured per stage. Invoices are due within 7 days of issuance. Work pauses on overdue invoices.

6. INTELLECTUAL PROPERTY
All final deliverables become the sole property of the Client upon final payment.

7. TERMINATION
Either party may terminate this Agreement with written notice. Outstanding work completed up to termination is payable.

SIGNED ELECTRONICALLY BY: {{SIGNATURE}}
Date: {{DATE}}
Project ID: {{PROJECT_ID}}`;
