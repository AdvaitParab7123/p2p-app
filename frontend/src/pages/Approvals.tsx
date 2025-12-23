import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  ClipboardList,
  CheckCircle,
  XCircle,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockRequisitions, mockInvoices, formatCurrency, formatDate, calculateBudgetStats } from '@/lib/mock-data';
import { toast } from 'sonner';

export function Approvals() {
  const { currentUser } = useAuth();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);

  const budgetStats = calculateBudgetStats();

  // Filter based on role
  const pendingRequisitions = currentUser?.role === 'dept_head'
    ? mockRequisitions.filter((r) => r.status === 'pending_dept_approval')
    : mockRequisitions.filter((r) => r.status === 'pending_finance_approval');

  const pendingInvoices = mockInvoices.filter(
    (i) => i.status === 'service_verified' && currentUser?.role === 'finance'
  );

  const handleAction = (item: any, action: 'approve' | 'reject') => {
    setSelectedItem(item);
    setActionType(action);
    setIsDialogOpen(true);
  };

  const confirmAction = () => {
    if (actionType === 'approve') {
      toast.success('Approved successfully!');
    } else {
      toast.error('Rejected successfully!');
    }
    setIsDialogOpen(false);
    setSelectedItem(null);
    setActionType(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Approval Queue</h1>
        <p className="text-muted-foreground mt-1">
          Review and approve pending requests
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-2xl font-bold text-amber-600">{pendingRequisitions.length}</p>
                <p className="text-xs text-muted-foreground">Pending Requisitions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        {currentUser?.role === 'finance' && (
          <>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold text-green-600">{pendingInvoices.length}</p>
                    <p className="text-xs text-muted-foreground">Invoices to Approve</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(budgetStats.availableBudget)}</p>
                    <p className="text-xs text-muted-foreground">Available Budget</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Approval Tabs */}
      <Tabs defaultValue="requisitions">
        <TabsList>
          <TabsTrigger value="requisitions">
            Requisitions ({pendingRequisitions.length})
          </TabsTrigger>
          {currentUser?.role === 'finance' && (
            <TabsTrigger value="invoices">
              Invoice Payments ({pendingInvoices.length})
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="requisitions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Pending Requisition Approvals
              </CardTitle>
              <CardDescription>
                {currentUser?.role === 'dept_head'
                  ? 'Requisitions awaiting your department approval'
                  : 'High-value requisitions requiring finance approval'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pendingRequisitions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p>No pending approvals! You're all caught up.</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Requisition ID</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Requester</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Selected Vendor</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingRequisitions.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs">{req.id.toUpperCase()}</TableCell>
                        <TableCell>
                          <div className="max-w-[200px] truncate">{req.itemDescription}</div>
                        </TableCell>
                        <TableCell>{req.requesterName}</TableCell>
                        <TableCell>{req.departmentName}</TableCell>
                        <TableCell>
                          <span className="font-medium">{formatCurrency(req.estimatedCost)}</span>
                          {req.estimatedCost > 500000 && (
                            <Badge variant="secondary" className="ml-2">High Value</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {req.rfqEntry?.selectedVendorId
                            ? req.rfqEntry.vendorADetails.vendorId === req.rfqEntry.selectedVendorId
                              ? req.rfqEntry.vendorADetails.vendorName
                              : req.rfqEntry.vendorBDetails.vendorId === req.rfqEntry.selectedVendorId
                              ? req.rfqEntry.vendorBDetails.vendorName
                              : req.rfqEntry.vendorCDetails.vendorName
                            : 'N/A'}
                        </TableCell>
                        <TableCell>{formatDate(req.createdAt)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedItem(req);
                                setActionType(null);
                                setIsDialogOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleAction(req, 'approve')}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleAction(req, 'reject')}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {currentUser?.role === 'finance' && (
          <TabsContent value="invoices" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Payment Approvals</CardTitle>
                <CardDescription>
                  Invoices verified by requesters, ready for payment approval
                </CardDescription>
              </CardHeader>
              <CardContent>
                {pendingInvoices.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                    <p>No pending invoice approvals!</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice Ref</TableHead>
                        <TableHead>PO Number</TableHead>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingInvoices.map((inv) => (
                        <TableRow key={inv.id}>
                          <TableCell className="font-mono text-xs">{inv.vendorInvoiceRef}</TableCell>
                          <TableCell>{inv.poNumber}</TableCell>
                          <TableCell>{inv.vendorName}</TableCell>
                          <TableCell className="font-medium">{formatCurrency(inv.invoiceAmount)}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">Service Verified</Badge>
                          </TableCell>
                          <TableCell>{formatDate(inv.submittedAt)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="default"
                                size="sm"
                                onClick={() => handleAction(inv, 'approve')}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve Payment
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Action Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve'
                ? 'Confirm Approval'
                : actionType === 'reject'
                ? 'Confirm Rejection'
                : 'View Details'}
            </DialogTitle>
            <DialogDescription>
              {actionType
                ? `You are about to ${actionType} this request.`
                : 'Review the details below.'}
            </DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              {'itemDescription' in selectedItem ? (
                // Requisition details
                <>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p className="font-medium">{selectedItem.itemDescription}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Amount</Label>
                      <p className="font-medium text-lg">{formatCurrency(selectedItem.estimatedCost)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Requester</Label>
                      <p className="font-medium">{selectedItem.requesterName}</p>
                    </div>
                  </div>
                </>
              ) : (
                // Invoice details
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Invoice Amount</Label>
                      <p className="font-medium text-lg">{formatCurrency(selectedItem.invoiceAmount)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Vendor</Label>
                      <p className="font-medium">{selectedItem.vendorName}</p>
                    </div>
                  </div>
                </>
              )}

              {actionType === 'reject' && (
                <div className="grid gap-2">
                  <Label htmlFor="reason">Reason for Rejection</Label>
                  <Textarea id="reason" placeholder="Please provide a reason..." />
                </div>
              )}

              {actionType === 'approve' && 'invoiceAmount' in selectedItem && (
                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    ✓ Upon approval, {formatCurrency(selectedItem.invoiceAmount)} will be moved from
                    Committed to Spent in the budget ledger.
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            {actionType && (
              <Button
                variant={actionType === 'approve' ? 'default' : 'destructive'}
                onClick={confirmAction}
              >
                {actionType === 'approve' ? 'Confirm Approval' : 'Confirm Rejection'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

