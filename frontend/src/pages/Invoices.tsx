import { useState } from 'react';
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
import {
  Receipt,
  Eye,
  CheckCircle,
  Clock,
  FileCheck,
  CreditCard,
  Download,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { mockInvoices, mockPurchaseOrders, formatCurrency, formatDate } from '@/lib/mock-data';
import type { InvoiceStatus } from '@/lib/types';
import { toast } from 'sonner';

const statusConfig: Record<InvoiceStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: React.ComponentType<{ className?: string }> }> = {
  submitted: { label: 'Submitted', variant: 'secondary', icon: Clock },
  service_verified: { label: 'Service Verified', variant: 'secondary', icon: FileCheck },
  finance_approved: { label: 'Finance Approved', variant: 'default', icon: CheckCircle },
  paid: { label: 'Paid', variant: 'default', icon: CreditCard },
  rejected: { label: 'Rejected', variant: 'destructive', icon: Clock },
};

export function Invoices() {
  const { currentUser } = useAuth();
  const [selectedInvoice, setSelectedInvoice] = useState<typeof mockInvoices[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleVerifyService = (invoiceId: string) => {
    toast.success('Service verified successfully! Invoice forwarded to Finance for approval.');
  };

  const handleViewDetails = (invoice: typeof mockInvoices[0]) => {
    setSelectedInvoice(invoice);
    setIsDialogOpen(true);
  };

  // Filter based on role - employees see invoices related to their requisitions
  const filteredInvoices = mockInvoices;

  const pendingVerification = filteredInvoices.filter((inv) => inv.status === 'submitted');
  const pendingPayment = filteredInvoices.filter((inv) => inv.status === 'service_verified');
  const paidInvoices = filteredInvoices.filter((inv) => inv.status === 'paid');

  const totalPending = pendingVerification.reduce((sum, inv) => sum + inv.invoiceAmount, 0);
  const totalPaid = paidInvoices.reduce((sum, inv) => sum + inv.invoiceAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
        <p className="text-muted-foreground mt-1">
          Track invoice status and payment workflow
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{filteredInvoices.length}</p>
                <p className="text-xs text-muted-foreground">Total Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-2xl font-bold text-amber-600">{pendingVerification.length}</p>
                <p className="text-xs text-muted-foreground">Pending Verification</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-blue-600">{pendingPayment.length}</p>
                <p className="text-xs text-muted-foreground">Awaiting Payment</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
                <p className="text-xs text-muted-foreground">Total Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Invoices</TabsTrigger>
          <TabsTrigger value="verify">
            Pending Verification ({pendingVerification.length})
          </TabsTrigger>
          <TabsTrigger value="payment">
            Awaiting Payment ({pendingPayment.length})
          </TabsTrigger>
          <TabsTrigger value="paid">Paid ({paidInvoices.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                All Invoices
              </CardTitle>
              <CardDescription>Complete invoice history with status tracking</CardDescription>
            </CardHeader>
            <CardContent>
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
                  {filteredInvoices.map((invoice) => {
                    const StatusIcon = statusConfig[invoice.status].icon;
                    return (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono text-xs">{invoice.vendorInvoiceRef}</TableCell>
                        <TableCell>{invoice.poNumber}</TableCell>
                        <TableCell>{invoice.vendorName}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(invoice.invoiceAmount)}</TableCell>
                        <TableCell>
                          <Badge variant={statusConfig[invoice.status].variant} className="gap-1">
                            <StatusIcon className="h-3 w-3" />
                            {statusConfig[invoice.status].label}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDate(invoice.submittedAt)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewDetails(invoice)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {invoice.status === 'submitted' && currentUser?.role === 'employee' && (
                              <Button
                                variant="default"
                                size="sm"
                                onClick={() => handleVerifyService(invoice.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Verify
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verify" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Service Verification</CardTitle>
              <CardDescription>
                Confirm that goods/services have been received before payment approval
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pendingVerification.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p>No invoices pending verification!</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice Ref</TableHead>
                      <TableHead>PO Number</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingVerification.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono text-xs">{invoice.vendorInvoiceRef}</TableCell>
                        <TableCell>{invoice.poNumber}</TableCell>
                        <TableCell>{invoice.vendorName}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(invoice.invoiceAmount)}</TableCell>
                        <TableCell>{formatDate(invoice.submittedAt)}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleVerifyService(invoice.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Verify Service Received
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Awaiting Payment Approval</CardTitle>
              <CardDescription>Invoices verified and ready for Finance approval</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingPayment.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p>No invoices awaiting payment!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingPayment.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{invoice.vendorInvoiceRef}</p>
                        <p className="text-sm text-muted-foreground">{invoice.vendorName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatCurrency(invoice.invoiceAmount)}</p>
                        <Badge variant="secondary">Verified</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="paid" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Paid Invoices</CardTitle>
              <CardDescription>Successfully processed payments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Paid On</TableHead>
                    <TableHead className="text-right">Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paidInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-mono text-xs">{invoice.vendorInvoiceRef}</TableCell>
                      <TableCell>{invoice.vendorName}</TableCell>
                      <TableCell className="font-medium text-green-600">
                        {formatCurrency(invoice.invoiceAmount)}
                      </TableCell>
                      <TableCell>{invoice.paidAt ? formatDate(invoice.paidAt) : '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invoice Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>{selectedInvoice?.vendorInvoiceRef}</DialogDescription>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">PO Number</p>
                  <p className="font-medium">{selectedInvoice.poNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant={statusConfig[selectedInvoice.status].variant} className="mt-1">
                    {statusConfig[selectedInvoice.status].label}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Vendor</p>
                <p className="font-medium">{selectedInvoice.vendorName}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Invoice Amount</p>
                <p className="text-2xl font-bold">{formatCurrency(selectedInvoice.invoiceAmount)}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Submitted</p>
                  <p className="font-medium">{formatDate(selectedInvoice.submittedAt)}</p>
                </div>
                {selectedInvoice.verifiedAt && (
                  <div>
                    <p className="text-sm text-muted-foreground">Verified</p>
                    <p className="font-medium">{formatDate(selectedInvoice.verifiedAt)}</p>
                  </div>
                )}
              </div>

              {selectedInvoice.paidAt && (
                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    ✓ Payment processed on {formatDate(selectedInvoice.paidAt)}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Close
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Download Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

