import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  ShoppingCart,
  Download,
  Eye,
  CheckCircle,
  Clock,
  Package,
} from 'lucide-react';
import { mockPurchaseOrders, mockInvoices, formatCurrency, formatDate } from '@/lib/mock-data';
import type { POStatus } from '@/lib/types';
import { toast } from 'sonner';

const statusConfig: Record<POStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  draft: { label: 'Draft', variant: 'outline' },
  pending_approval: { label: 'Pending Approval', variant: 'secondary' },
  issued: { label: 'Issued', variant: 'default' },
  acknowledged: { label: 'Acknowledged', variant: 'default' },
  partially_invoiced: { label: 'Partially Invoiced', variant: 'secondary' },
  closed: { label: 'Closed', variant: 'outline' },
};

export function PurchaseOrders() {
  const [selectedPO, setSelectedPO] = useState<typeof mockPurchaseOrders[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleViewDetails = (po: typeof mockPurchaseOrders[0]) => {
    setSelectedPO(po);
    setIsDialogOpen(true);
  };

  const handleDownloadPDF = (poNumber: string) => {
    toast.success(`Downloading ${poNumber}.pdf`);
  };

  // Calculate invoiced amount for each PO
  const getInvoicedAmount = (poId: string) => {
    return mockInvoices
      .filter((inv) => inv.poId === poId)
      .reduce((sum, inv) => sum + inv.invoiceAmount, 0);
  };

  const activePOs = mockPurchaseOrders.filter((po) => po.status !== 'closed' && po.status !== 'draft');
  const totalPOValue = mockPurchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Purchase Orders</h1>
        <p className="text-muted-foreground mt-1">
          Track and manage purchase orders
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{mockPurchaseOrders.length}</p>
                <p className="text-xs text-muted-foreground">Total POs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-blue-600">{activePOs.length}</p>
                <p className="text-xs text-muted-foreground">Active POs</p>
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
                  {mockPurchaseOrders.filter((po) => po.status === 'issued').length}
                </p>
                <p className="text-xs text-muted-foreground">Awaiting Acknowledgment</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalPOValue)}</p>
                <p className="text-xs text-muted-foreground">Total PO Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* PO Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            All Purchase Orders
          </CardTitle>
          <CardDescription>
            Complete list of purchase orders with status tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Invoiced</TableHead>
                <TableHead>Remaining</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Issued Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPurchaseOrders.map((po) => {
                const invoiced = getInvoicedAmount(po.id);
                const remaining = po.totalAmount - invoiced;
                
                return (
                  <TableRow key={po.id}>
                    <TableCell className="font-mono font-medium">{po.poNumber}</TableCell>
                    <TableCell>{po.vendorName}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(po.totalAmount)}</TableCell>
                    <TableCell className="text-green-600">{formatCurrency(invoiced)}</TableCell>
                    <TableCell className="text-amber-600">{formatCurrency(remaining)}</TableCell>
                    <TableCell>
                      <Badge variant={statusConfig[po.status].variant}>
                        {statusConfig[po.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>{po.issuedAt ? formatDate(po.issuedAt) : '-'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(po)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadPDF(po.poNumber)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* PO Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedPO?.poNumber}</DialogTitle>
            <DialogDescription>Purchase Order Details</DialogDescription>
          </DialogHeader>
          {selectedPO && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Vendor</p>
                  <p className="font-medium">{selectedPO.vendorName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant={statusConfig[selectedPO.status].variant} className="mt-1">
                    {statusConfig[selectedPO.status].label}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="font-medium text-lg">{formatCurrency(selectedPO.totalAmount)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Invoiced</p>
                  <p className="font-medium text-lg text-green-600">
                    {formatCurrency(getInvoicedAmount(selectedPO.id))}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className="font-medium text-lg text-amber-600">
                    {formatCurrency(selectedPO.totalAmount - getInvoicedAmount(selectedPO.id))}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Line Items</p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Qty</TableHead>
                      <TableHead className="text-right">Unit Price</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedPO.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-right">{item.quantity}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.unitPrice)}</TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(item.totalPrice)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Created Date</p>
                  <p className="font-medium">{formatDate(selectedPO.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Issued Date</p>
                  <p className="font-medium">
                    {selectedPO.issuedAt ? formatDate(selectedPO.issuedAt) : 'Not issued yet'}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => selectedPO && handleDownloadPDF(selectedPO.poNumber)}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

