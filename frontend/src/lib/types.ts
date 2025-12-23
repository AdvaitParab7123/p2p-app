// User Roles
export type UserRole = 'employee' | 'dept_head' | 'finance' | 'vendor';

// User
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  vendorId?: string; // For vendor users
  avatar?: string;
}

// Department
export interface Department {
  id: string;
  name: string;
  headUserId: string;
}

// Budget Ledger
export interface BudgetLedger {
  id: string;
  departmentId: string;
  fiscalYear: number;
  totalBudget: number;
  amountCommitted: number;
  amountSpent: number;
}

// Vendor Status
export type VendorStatus = 'pending_docs' | 'active' | 'blacklisted';

// Vendor
export interface Vendor {
  id: string;
  name: string;
  taxId: string;
  bankingInfo: {
    bankName: string;
    accountNumber: string;
    ifscCode: string;
  };
  contactEmail: string;
  contactPhone: string;
  status: VendorStatus;
  createdAt: string;
}

// Requisition Status
export type RequisitionStatus = 
  | 'draft'
  | 'pending_dept_approval'
  | 'pending_finance_approval'
  | 'approved'
  | 'rejected'
  | 'cancelled';

// Vendor Quote Details for RFQ
export interface VendorQuote {
  vendorId: string;
  vendorName: string;
  quotedAmount: number;
  deliveryDays: number;
  remarks: string;
}

// RFQ Entry (3 Quotes)
export interface RFQEntry {
  id: string;
  requisitionId: string;
  vendorADetails: VendorQuote;
  vendorBDetails: VendorQuote;
  vendorCDetails: VendorQuote;
  selectedVendorId: string;
  justification: string;
}

// Requisition
export interface Requisition {
  id: string;
  requesterId: string;
  requesterName: string;
  departmentId: string;
  departmentName: string;
  itemDescription: string;
  estimatedCost: number;
  status: RequisitionStatus;
  rfqEntry?: RFQEntry;
  createdAt: string;
  updatedAt: string;
}

// Purchase Order Status
export type POStatus = 
  | 'draft'
  | 'pending_approval'
  | 'issued'
  | 'acknowledged'
  | 'partially_invoiced'
  | 'closed';

// Purchase Order
export interface PurchaseOrder {
  id: string;
  poNumber: string;
  requisitionId: string;
  vendorId: string;
  vendorName: string;
  totalAmount: number;
  status: POStatus;
  createdAt: string;
  issuedAt?: string;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }[];
}

// Invoice Status
export type InvoiceStatus = 
  | 'submitted'
  | 'service_verified'
  | 'finance_approved'
  | 'paid'
  | 'rejected';

// Invoice
export interface Invoice {
  id: string;
  poId: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  vendorInvoiceRef: string;
  invoiceAmount: number;
  invoiceFileUrl: string;
  status: InvoiceStatus;
  submittedAt: string;
  verifiedAt?: string;
  approvedAt?: string;
  paidAt?: string;
}

// Audit Log
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entityType: 'requisition' | 'purchase_order' | 'invoice' | 'vendor' | 'budget';
  entityId: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalBudget: number;
  totalCommitted: number;
  totalSpent: number;
  availableBudget: number;
  pendingRequisitions: number;
  pendingApprovals: number;
  activeVendors: number;
  pendingInvoices: number;
}

