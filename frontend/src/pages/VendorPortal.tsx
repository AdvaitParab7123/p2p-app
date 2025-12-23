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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Package,
  Download,
  Upload,
  CheckCircle,
  Clock,
  Receipt,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { mockPurchaseOrders, mockInvoices, formatCurrency, formatDate } from '@/lib/mock-data';
import type { POStatus, InvoiceStatus } from '@/lib/types';
import { toast } from 'sonner';

const poStatusConfig: Record<POStatus, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  draft: { label: 'Draft', variant: 'outline' },
  pending_approval: { label: 'Pending', variant: 'secondary' },
  issued: { label: 'New Order', variant: 'default' },
  acknowledged: { label: 'Acknowledged', variant: 'default' },
  partially_invoiced: { label: 'Partially Invoiced', variant: 'secondary' },
  closed: { label: 'Closed', variant: 'outline' },
};

const invoiceStatusConfig: Record<InvoiceStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  submitted: { label: 'Submitted', variant: 'secondary' },
  service_verified: { label: 'Verified', variant: 'secondary' },
  finance_approved: { label: 'Approved', variant: 'default' },
  paid: { label: 'Paid', variant: 'default' },
  rejected: { label: 'Rejected', variant: 'destructive' },
};

export function VendorOrders() {
  const { currentUser } = useAuth();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedPO, setSelectedPO] = useState<typeof mockPurchaseOrders[0] | null>(null);
  const [invoiceAmount, setInvoiceAmount] = useState('');

  // Filter POs for the current vendor
  const vendorId = currentUser?.vendorId || 'vendor-1';
  const vendorPOs = mockPurchaseOrders.filter((po) => po.vendorId === vendorId);
  const vendorInvoices = mockInvoices.filter((inv) => inv.vendorId === vendorId);

  const newOrders = vendorPOs.filter((po) => po.status === 'issued');
  const activeOrders = vendorPOs.filter((po) => 
    po.status === 'acknowledged' || po.status === 'partially_invoiced'
  );

  const handleAcknowledge = (poId: string) => {
    toast.success('Purchase Order acknowledged successfully!');
  };

  const handleDownloadPO = (poNumber: string) => {
    toast.success(`Downloading ${poNumber}.pdf`);
  };

  const openUploadDialog = (po: typeof mockPurchaseOrders[0]) => {
    setSelectedPO(po);
    setInvoiceAmount('');
    setIsUploadDialogOpen(true);
  };

  const handleUploadInvoice = () => {
    if (!selectedPO) return;

    const amount = parseFloat(invoiceAmount);
    const invoiced = mockInvoices
      .filter((inv) => inv.poId === selectedPO.id)
      .reduce((sum, inv) => sum + inv.invoiceAmount, 0);
    const remaining = selectedPO.totalAmount - invoiced;

    if (amount > remaining) {
      toast.error(`Invoice amount cannot exceed remaining amount of ${formatCurrency(remaining)}`);
      return;
    }

    toast.success('Invoice submitted successfully!');
    setIsUploadDialogOpen(false);
    setSelectedPO(null);
  };

  // Calculate totals
  const totalOrderValue = vendorPOs.reduce((sum, po) => sum + po.totalAmount, 0);
  const totalInvoiced = vendorInvoices.reduce((sum, inv) => sum + inv.invoiceAmount, 0);
  const totalPaid = vendorInvoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.invoiceAmount, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Welcome, {currentUser?.name}</h1>
              <p className="text-muted-foreground mt-1">
                Manage your orders and submit invoices
              </p>
            </div>
            {newOrders.length > 0 && (
              <Badge variant="default" className="text-lg px-4 py-2">
                {newOrders.length} New Order{newOrders.length > 1 ? 's' : ''}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{vendorPOs.length}</p>
                <p className="text-xs text-muted-foreground">Total Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalOrderValue)}</p>
                <p className="text-xs text-muted-foreground">Total Order Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-2xl font-bold text-amber-600">{formatCurrency(totalInvoiced)}</p>
                <p className="text-xs text-muted-foreground">Total Invoiced</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
                <p className="text-xs text-muted-foreground">Total Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New Orders Alert */}
      {newOrders.length > 0 && (
        <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-amber-800 dark:text-amber-200 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              New Orders Require Acknowledgment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {newOrders.map((po) => (
                <div key={po.id} className="flex items-center justify-between p-3 bg-white dark:bg-background rounded-lg">
                  <div>
                    <p className="font-medium">{po.poNumber}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(po.totalAmount)} • Issued {formatDate(po.issuedAt || po.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleDownloadPO(po.poNumber)}>
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button size="sm" onClick={() => handleAcknowledge(po.id)}>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Acknowledge
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            My Orders
          </CardTitle>
          <CardDescription>All purchase orders assigned to you</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Invoiced</TableHead>
                <TableHead>Remaining</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendorPOs.map((po) => {
                const invoiced = mockInvoices
                  .filter((inv) => inv.poId === po.id)
                  .reduce((sum, inv) => sum + inv.invoiceAmount, 0);
                const remaining = po.totalAmount - invoiced;

                return (
                  <TableRow key={po.id}>
                    <TableCell className="font-mono font-medium">{po.poNumber}</TableCell>
                    <TableCell>{formatDate(po.issuedAt || po.createdAt)}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(po.totalAmount)}</TableCell>
                    <TableCell className="text-green-600">{formatCurrency(invoiced)}</TableCell>
                    <TableCell className="text-amber-600">{formatCurrency(remaining)}</TableCell>
                    <TableCell>
                      <Badge variant={poStatusConfig[po.status].variant}>
                        {poStatusConfig[po.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadPO(po.poNumber)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        {po.status === 'issued' && (
                          <Button size="sm" onClick={() => handleAcknowledge(po.id)}>
                            Acknowledge
                          </Button>
                        )}
                        {(po.status === 'acknowledged' || po.status === 'partially_invoiced') && remaining > 0 && (
                          <Button size="sm" onClick={() => openUploadDialog(po)}>
                            <Upload className="h-4 w-4 mr-1" />
                            Upload Invoice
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

      {/* Upload Invoice Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Invoice</DialogTitle>
            <DialogDescription>
              Submit an invoice for {selectedPO?.poNumber}
            </DialogDescription>
          </DialogHeader>
          {selectedPO && (
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">PO Total</p>
                    <p className="font-medium">{formatCurrency(selectedPO.totalAmount)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Already Invoiced</p>
                    <p className="font-medium">
                      {formatCurrency(
                        mockInvoices
                          .filter((inv) => inv.poId === selectedPO.id)
                          .reduce((sum, inv) => sum + inv.invoiceAmount, 0)
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="invoice-ref">Invoice Reference Number</Label>
                <Input id="invoice-ref" placeholder="INV-2024-XXXX" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="invoice-amount">Invoice Amount (₹)</Label>
                <Input
                  id="invoice-amount"
                  type="number"
                  placeholder="Enter amount"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Maximum: {formatCurrency(
                    selectedPO.totalAmount -
                      mockInvoices
                        .filter((inv) => inv.poId === selectedPO.id)
                        .reduce((sum, inv) => sum + inv.invoiceAmount, 0)
                  )}
                </p>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="invoice-file">Invoice Document (PDF)</Label>
                <Input id="invoice-file" type="file" accept=".pdf" />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUploadInvoice}>
              <Upload className="h-4 w-4 mr-2" />
              Submit Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function VendorInvoices() {
  const { currentUser } = useAuth();

  // Filter invoices for the current vendor
  const vendorId = currentUser?.vendorId || 'vendor-1';
  const vendorInvoices = mockInvoices.filter((inv) => inv.vendorId === vendorId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Invoices</h1>
        <p className="text-muted-foreground mt-1">Track your submitted invoices and payment status</p>
      </div>

      {/* Invoice Status Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{vendorInvoices.length}</p>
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
                <p className="text-2xl font-bold text-amber-600">
                  {vendorInvoices.filter((inv) => inv.status === 'submitted' || inv.status === 'service_verified').length}
                </p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {vendorInvoices.filter((inv) => inv.status === 'paid').length}
                </p>
                <p className="text-xs text-muted-foreground">Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(
                    vendorInvoices
                      .filter((inv) => inv.status === 'paid')
                      .reduce((sum, inv) => sum + inv.invoiceAmount, 0)
                  )}
                </p>
                <p className="text-xs text-muted-foreground">Total Received</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Invoice History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice Ref</TableHead>
                <TableHead>PO Number</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Paid On</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendorInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-mono text-xs">{invoice.vendorInvoiceRef}</TableCell>
                  <TableCell>{invoice.poNumber}</TableCell>
                  <TableCell className="font-medium">{formatCurrency(invoice.invoiceAmount)}</TableCell>
                  <TableCell>{formatDate(invoice.submittedAt)}</TableCell>
                  <TableCell>
                    <Badge variant={invoiceStatusConfig[invoice.status].variant}>
                      {invoiceStatusConfig[invoice.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {invoice.paidAt ? formatDate(invoice.paidAt) : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

