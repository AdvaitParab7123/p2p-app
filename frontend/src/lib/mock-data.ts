import type {
  User,
  Department,
  BudgetLedger,
  Vendor,
  Requisition,
  PurchaseOrder,
  Invoice,
  AuditLog,
} from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@netcore.com',
    role: 'employee',
    departmentId: 'dept-1',
    avatar: 'RS',
  },
  {
    id: 'user-2',
    name: 'Priya Patel',
    email: 'priya.patel@netcore.com',
    role: 'dept_head',
    departmentId: 'dept-1',
    avatar: 'PP',
  },
  {
    id: 'user-3',
    name: 'Amit Kumar',
    email: 'amit.kumar@netcore.com',
    role: 'finance',
    departmentId: 'dept-3',
    avatar: 'AK',
  },
  {
    id: 'user-4',
    name: 'TechSupply India Pvt Ltd',
    email: 'orders@techsupply.in',
    role: 'vendor',
    vendorId: 'vendor-1',
    avatar: 'TS',
  },
  {
    id: 'user-5',
    name: 'Neha Gupta',
    email: 'neha.gupta@netcore.com',
    role: 'employee',
    departmentId: 'dept-2',
    avatar: 'NG',
  },
  {
    id: 'user-6',
    name: 'Vikram Singh',
    email: 'vikram.singh@netcore.com',
    role: 'dept_head',
    departmentId: 'dept-2',
    avatar: 'VS',
  },
];

// Mock Departments
export const mockDepartments: Department[] = [
  { id: 'dept-1', name: 'Engineering', headUserId: 'user-2' },
  { id: 'dept-2', name: 'Marketing', headUserId: 'user-6' },
  { id: 'dept-3', name: 'Finance & Legal', headUserId: 'user-3' },
  { id: 'dept-4', name: 'Human Resources', headUserId: 'user-2' },
  { id: 'dept-5', name: 'Operations', headUserId: 'user-6' },
];

// Mock Budget Ledgers
export const mockBudgetLedgers: BudgetLedger[] = [
  {
    id: 'budget-1',
    departmentId: 'dept-1',
    fiscalYear: 2025,
    totalBudget: 5000000,
    amountCommitted: 1200000,
    amountSpent: 800000,
  },
  {
    id: 'budget-2',
    departmentId: 'dept-2',
    fiscalYear: 2025,
    totalBudget: 3000000,
    amountCommitted: 450000,
    amountSpent: 650000,
  },
  {
    id: 'budget-3',
    departmentId: 'dept-3',
    fiscalYear: 2025,
    totalBudget: 1500000,
    amountCommitted: 200000,
    amountSpent: 350000,
  },
  {
    id: 'budget-4',
    departmentId: 'dept-4',
    fiscalYear: 2025,
    totalBudget: 2000000,
    amountCommitted: 300000,
    amountSpent: 400000,
  },
  {
    id: 'budget-5',
    departmentId: 'dept-5',
    fiscalYear: 2025,
    totalBudget: 4000000,
    amountCommitted: 800000,
    amountSpent: 1200000,
  },
];

// Mock Vendors
export const mockVendors: Vendor[] = [
  {
    id: 'vendor-1',
    name: 'TechSupply India Pvt Ltd',
    taxId: 'GSTIN29ABCDE1234F1Z5',
    bankingInfo: {
      bankName: 'HDFC Bank',
      accountNumber: '50100123456789',
      ifscCode: 'HDFC0001234',
    },
    contactEmail: 'orders@techsupply.in',
    contactPhone: '+91 9876543210',
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: 'vendor-2',
    name: 'Office Essentials Corp',
    taxId: 'GSTIN27FGHIJ5678K2L6',
    bankingInfo: {
      bankName: 'ICICI Bank',
      accountNumber: '40200987654321',
      ifscCode: 'ICIC0005678',
    },
    contactEmail: 'sales@officeessentials.com',
    contactPhone: '+91 9123456780',
    status: 'active',
    createdAt: '2024-02-20',
  },
  {
    id: 'vendor-3',
    name: 'CloudServe Solutions',
    taxId: 'GSTIN06MNOPQ9012R3S7',
    bankingInfo: {
      bankName: 'Axis Bank',
      accountNumber: '30300456789012',
      ifscCode: 'UTIB0009012',
    },
    contactEmail: 'billing@cloudserve.io',
    contactPhone: '+91 9988776655',
    status: 'pending_docs',
    createdAt: '2024-11-10',
  },
  {
    id: 'vendor-4',
    name: 'PrintWorks Ltd',
    taxId: 'GSTIN09RSTUV3456W4X8',
    bankingInfo: {
      bankName: 'SBI',
      accountNumber: '20400111222333',
      ifscCode: 'SBIN0003456',
    },
    contactEmail: 'orders@printworks.in',
    contactPhone: '+91 9000111222',
    status: 'blacklisted',
    createdAt: '2023-06-15',
  },
  {
    id: 'vendor-5',
    name: 'FurniturePro India',
    taxId: 'GSTIN33WXYZA7890B5C9',
    bankingInfo: {
      bankName: 'Kotak Bank',
      accountNumber: '10500333444555',
      ifscCode: 'KKBK0007890',
    },
    contactEmail: 'contact@furniturepro.in',
    contactPhone: '+91 9555666777',
    status: 'active',
    createdAt: '2024-03-05',
  },
];

// Mock Requisitions
export const mockRequisitions: Requisition[] = [
  {
    id: 'req-1',
    requesterId: 'user-1',
    requesterName: 'Rahul Sharma',
    departmentId: 'dept-1',
    departmentName: 'Engineering',
    itemDescription: 'Dell Latitude 5540 Laptops (10 units) for new developer team',
    estimatedCost: 850000,
    status: 'pending_dept_approval',
    createdAt: '2024-12-15',
    updatedAt: '2024-12-15',
    rfqEntry: {
      id: 'rfq-1',
      requisitionId: 'req-1',
      vendorADetails: {
        vendorId: 'vendor-1',
        vendorName: 'TechSupply India Pvt Ltd',
        quotedAmount: 850000,
        deliveryDays: 7,
        remarks: 'In stock, immediate dispatch',
      },
      vendorBDetails: {
        vendorId: 'vendor-2',
        vendorName: 'Office Essentials Corp',
        quotedAmount: 875000,
        deliveryDays: 10,
        remarks: 'Free extended warranty',
      },
      vendorCDetails: {
        vendorId: 'vendor-5',
        vendorName: 'FurniturePro India',
        quotedAmount: 890000,
        deliveryDays: 14,
        remarks: 'Includes setup service',
      },
      selectedVendorId: 'vendor-1',
      justification: 'Best price with fastest delivery. TechSupply has proven track record.',
    },
  },
  {
    id: 'req-2',
    requesterId: 'user-5',
    requesterName: 'Neha Gupta',
    departmentId: 'dept-2',
    departmentName: 'Marketing',
    itemDescription: 'Annual Adobe Creative Cloud License (25 seats)',
    estimatedCost: 325000,
    status: 'pending_finance_approval',
    createdAt: '2024-12-10',
    updatedAt: '2024-12-12',
    rfqEntry: {
      id: 'rfq-2',
      requisitionId: 'req-2',
      vendorADetails: {
        vendorId: 'vendor-1',
        vendorName: 'TechSupply India Pvt Ltd',
        quotedAmount: 340000,
        deliveryDays: 1,
        remarks: 'Authorized reseller',
      },
      vendorBDetails: {
        vendorId: 'vendor-3',
        vendorName: 'CloudServe Solutions',
        quotedAmount: 325000,
        deliveryDays: 2,
        remarks: 'Volume discount applied',
      },
      vendorCDetails: {
        vendorId: 'vendor-2',
        vendorName: 'Office Essentials Corp',
        quotedAmount: 350000,
        deliveryDays: 3,
        remarks: 'Standard pricing',
      },
      selectedVendorId: 'vendor-3',
      justification: 'CloudServe offers best volume pricing for software licenses.',
    },
  },
  {
    id: 'req-3',
    requesterId: 'user-1',
    requesterName: 'Rahul Sharma',
    departmentId: 'dept-1',
    departmentName: 'Engineering',
    itemDescription: 'Standing Desks for Team (5 units)',
    estimatedCost: 75000,
    status: 'approved',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-05',
    rfqEntry: {
      id: 'rfq-3',
      requisitionId: 'req-3',
      vendorADetails: {
        vendorId: 'vendor-5',
        vendorName: 'FurniturePro India',
        quotedAmount: 75000,
        deliveryDays: 5,
        remarks: 'Premium quality, 5-year warranty',
      },
      vendorBDetails: {
        vendorId: 'vendor-2',
        vendorName: 'Office Essentials Corp',
        quotedAmount: 82000,
        deliveryDays: 7,
        remarks: 'Standard warranty',
      },
      vendorCDetails: {
        vendorId: 'vendor-1',
        vendorName: 'TechSupply India Pvt Ltd',
        quotedAmount: 79000,
        deliveryDays: 10,
        remarks: 'Includes assembly',
      },
      selectedVendorId: 'vendor-5',
      justification: 'FurniturePro specializes in office furniture with best warranty.',
    },
  },
  {
    id: 'req-4',
    requesterId: 'user-5',
    requesterName: 'Neha Gupta',
    departmentId: 'dept-2',
    departmentName: 'Marketing',
    itemDescription: 'Trade Show Display Materials',
    estimatedCost: 45000,
    status: 'draft',
    createdAt: '2024-12-18',
    updatedAt: '2024-12-18',
  },
];

// Mock Purchase Orders
export const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po-1',
    poNumber: 'PO-2024-001',
    requisitionId: 'req-3',
    vendorId: 'vendor-5',
    vendorName: 'FurniturePro India',
    totalAmount: 75000,
    status: 'acknowledged',
    createdAt: '2024-12-05',
    issuedAt: '2024-12-06',
    items: [
      {
        description: 'Electric Standing Desk - Premium',
        quantity: 5,
        unitPrice: 15000,
        totalPrice: 75000,
      },
    ],
  },
  {
    id: 'po-2',
    poNumber: 'PO-2024-002',
    requisitionId: 'req-old-1',
    vendorId: 'vendor-1',
    vendorName: 'TechSupply India Pvt Ltd',
    totalAmount: 420000,
    status: 'partially_invoiced',
    createdAt: '2024-11-20',
    issuedAt: '2024-11-21',
    items: [
      {
        description: 'Dell Monitor 27" 4K',
        quantity: 20,
        unitPrice: 21000,
        totalPrice: 420000,
      },
    ],
  },
  {
    id: 'po-3',
    poNumber: 'PO-2024-003',
    requisitionId: 'req-old-2',
    vendorId: 'vendor-2',
    vendorName: 'Office Essentials Corp',
    totalAmount: 180000,
    status: 'closed',
    createdAt: '2024-10-15',
    issuedAt: '2024-10-16',
    items: [
      {
        description: 'Ergonomic Office Chairs',
        quantity: 15,
        unitPrice: 12000,
        totalPrice: 180000,
      },
    ],
  },
  {
    id: 'po-4',
    poNumber: 'PO-2024-004',
    requisitionId: 'req-old-3',
    vendorId: 'vendor-1',
    vendorName: 'TechSupply India Pvt Ltd',
    totalAmount: 250000,
    status: 'issued',
    createdAt: '2024-12-18',
    issuedAt: '2024-12-18',
    items: [
      {
        description: 'MacBook Pro M3 14"',
        quantity: 2,
        unitPrice: 125000,
        totalPrice: 250000,
      },
    ],
  },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    poId: 'po-2',
    poNumber: 'PO-2024-002',
    vendorId: 'vendor-1',
    vendorName: 'TechSupply India Pvt Ltd',
    vendorInvoiceRef: 'TSI-2024-11-0456',
    invoiceAmount: 210000,
    invoiceFileUrl: '/invoices/inv-1.pdf',
    status: 'paid',
    submittedAt: '2024-11-25',
    verifiedAt: '2024-11-26',
    approvedAt: '2024-11-27',
    paidAt: '2024-11-30',
  },
  {
    id: 'inv-2',
    poId: 'po-2',
    poNumber: 'PO-2024-002',
    vendorId: 'vendor-1',
    vendorName: 'TechSupply India Pvt Ltd',
    vendorInvoiceRef: 'TSI-2024-12-0512',
    invoiceAmount: 105000,
    invoiceFileUrl: '/invoices/inv-2.pdf',
    status: 'service_verified',
    submittedAt: '2024-12-10',
    verifiedAt: '2024-12-12',
  },
  {
    id: 'inv-3',
    poId: 'po-3',
    poNumber: 'PO-2024-003',
    vendorId: 'vendor-2',
    vendorName: 'Office Essentials Corp',
    vendorInvoiceRef: 'OEC-2024-1089',
    invoiceAmount: 180000,
    invoiceFileUrl: '/invoices/inv-3.pdf',
    status: 'paid',
    submittedAt: '2024-10-25',
    verifiedAt: '2024-10-26',
    approvedAt: '2024-10-27',
    paidAt: '2024-10-30',
  },
  {
    id: 'inv-4',
    poId: 'po-1',
    poNumber: 'PO-2024-001',
    vendorId: 'vendor-5',
    vendorName: 'FurniturePro India',
    vendorInvoiceRef: 'FPI-2024-0892',
    invoiceAmount: 75000,
    invoiceFileUrl: '/invoices/inv-4.pdf',
    status: 'submitted',
    submittedAt: '2024-12-20',
  },
];

// Mock Audit Logs
export const mockAuditLogs: AuditLog[] = [
  {
    id: 'audit-1',
    userId: 'user-2',
    userName: 'Priya Patel',
    action: 'Approved Requisition',
    entityType: 'requisition',
    entityId: 'req-3',
    details: 'Approved standing desks requisition for Engineering team',
    ipAddress: '192.168.1.105',
    timestamp: '2024-12-05 10:30:00',
  },
  {
    id: 'audit-2',
    userId: 'user-3',
    userName: 'Amit Kumar',
    action: 'Issued Purchase Order',
    entityType: 'purchase_order',
    entityId: 'po-1',
    details: 'PO-2024-001 issued to FurniturePro India',
    ipAddress: '192.168.1.110',
    timestamp: '2024-12-06 09:15:00',
  },
  {
    id: 'audit-3',
    userId: 'user-3',
    userName: 'Amit Kumar',
    action: 'Payment Approved',
    entityType: 'invoice',
    entityId: 'inv-1',
    details: 'Approved payment of ₹2,10,000 for TSI-2024-11-0456',
    ipAddress: '192.168.1.110',
    timestamp: '2024-11-27 14:45:00',
  },
  {
    id: 'audit-4',
    userId: 'user-1',
    userName: 'Rahul Sharma',
    action: 'Service Verified',
    entityType: 'invoice',
    entityId: 'inv-2',
    details: 'Verified receipt of 10 Dell Monitors',
    ipAddress: '192.168.1.102',
    timestamp: '2024-12-12 11:20:00',
  },
  {
    id: 'audit-5',
    userId: 'user-3',
    userName: 'Amit Kumar',
    action: 'Vendor Status Changed',
    entityType: 'vendor',
    entityId: 'vendor-4',
    details: 'Status changed from Active to Blacklisted - Quality issues',
    ipAddress: '192.168.1.110',
    timestamp: '2024-09-15 16:30:00',
  },
];

// Helper function to get department name by ID
export function getDepartmentName(deptId: string): string {
  return mockDepartments.find(d => d.id === deptId)?.name || 'Unknown';
}

// Helper function to get vendor name by ID
export function getVendorName(vendorId: string): string {
  return mockVendors.find(v => v.id === vendorId)?.name || 'Unknown';
}

// Helper function to calculate budget stats
export function calculateBudgetStats() {
  const totalBudget = mockBudgetLedgers.reduce((sum, b) => sum + b.totalBudget, 0);
  const totalCommitted = mockBudgetLedgers.reduce((sum, b) => sum + b.amountCommitted, 0);
  const totalSpent = mockBudgetLedgers.reduce((sum, b) => sum + b.amountSpent, 0);
  
  return {
    totalBudget,
    totalCommitted,
    totalSpent,
    availableBudget: totalBudget - totalCommitted - totalSpent,
  };
}

// Format currency in INR
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format date
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

