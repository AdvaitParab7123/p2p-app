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
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Plus,
  MoreHorizontal,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Mail,
  Phone,
} from 'lucide-react';
import { mockVendors, formatDate } from '@/lib/mock-data';
import type { VendorStatus } from '@/lib/types';
import { toast } from 'sonner';

const statusConfig: Record<VendorStatus, { label: string; variant: 'default' | 'secondary' | 'destructive'; icon: React.ComponentType<{ className?: string }> }> = {
  active: { label: 'Active', variant: 'default', icon: CheckCircle },
  pending_docs: { label: 'Pending Docs', variant: 'secondary', icon: Clock },
  blacklisted: { label: 'Blacklisted', variant: 'destructive', icon: XCircle },
};

export function Vendors() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<typeof mockVendors[0] | null>(null);

  const activeCount = mockVendors.filter((v) => v.status === 'active').length;
  const pendingCount = mockVendors.filter((v) => v.status === 'pending_docs').length;
  const blacklistedCount = mockVendors.filter((v) => v.status === 'blacklisted').length;

  const handleAddVendor = () => {
    toast.success('Vendor added successfully! Status set to Pending Docs.');
    setIsDialogOpen(false);
  };

  const handleStatusChange = (_vendorId: string, newStatus: VendorStatus) => {
    toast.success(`Vendor status updated to ${statusConfig[newStatus].label}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vendor Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage vendor onboarding and status
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Vendor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Vendor</DialogTitle>
              <DialogDescription>
                Enter vendor details for onboarding. Status will be set to "Pending Docs" until verified.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="vendor-name">Company Name</Label>
                  <Input id="vendor-name" placeholder="Vendor Company Pvt Ltd" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="tax-id">Tax ID (GSTIN)</Label>
                  <Input id="tax-id" placeholder="GSTIN29ABCDE1234F1Z5" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="contact-email">Contact Email</Label>
                  <Input id="contact-email" type="email" placeholder="contact@vendor.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-phone">Contact Phone</Label>
                  <Input id="contact-phone" placeholder="+91 9876543210" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Banking Information</Label>
                <div className="grid grid-cols-3 gap-4">
                  <Input placeholder="Bank Name" />
                  <Input placeholder="Account Number" />
                  <Input placeholder="IFSC Code" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Additional notes about the vendor..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddVendor}>Add Vendor</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Active Vendors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{activeCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready for PO issuance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-500" />
              Pending Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">{pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting document verification</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" />
              Blacklisted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{blacklistedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Cannot receive POs</p>
          </CardContent>
        </Card>
      </div>

      {/* Vendor Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            All Vendors
          </CardTitle>
          <CardDescription>
            Complete list of registered vendors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor Name</TableHead>
                <TableHead>Tax ID</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Bank Details</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Added On</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockVendors.map((vendor) => {
                const status = statusConfig[vendor.status];
                const StatusIcon = status.icon;
                
                return (
                  <TableRow key={vendor.id}>
                    <TableCell>
                      <div className="font-medium">{vendor.name}</div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{vendor.taxId}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <Mail className="h-3 w-3 mr-1 text-muted-foreground" />
                          {vendor.contactEmail}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Phone className="h-3 w-3 mr-1" />
                          {vendor.contactPhone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{vendor.bankingInfo.bankName}</div>
                        <div className="text-muted-foreground text-xs">
                          A/C: {vendor.bankingInfo.accountNumber.slice(-4).padStart(vendor.bankingInfo.accountNumber.length, '*')}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant} className="gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(vendor.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => setSelectedVendor(vendor)}>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                          {vendor.status !== 'active' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, 'active')}>
                              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                              Set Active
                            </DropdownMenuItem>
                          )}
                          {vendor.status !== 'pending_docs' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, 'pending_docs')}>
                              <Clock className="h-4 w-4 mr-2 text-amber-500" />
                              Set Pending
                            </DropdownMenuItem>
                          )}
                          {vendor.status !== 'blacklisted' && (
                            <DropdownMenuItem
                              onClick={() => handleStatusChange(vendor.id, 'blacklisted')}
                              className="text-red-600"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Blacklist
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Vendor Detail Dialog */}
      <Dialog open={!!selectedVendor} onOpenChange={() => setSelectedVendor(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedVendor?.name}</DialogTitle>
            <DialogDescription>Vendor details and information</DialogDescription>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Tax ID</Label>
                  <p className="font-mono text-sm">{selectedVendor.taxId}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={statusConfig[selectedVendor.status].variant} className="mt-1">
                    {statusConfig[selectedVendor.status].label}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Contact Information</Label>
                <p className="text-sm">{selectedVendor.contactEmail}</p>
                <p className="text-sm text-muted-foreground">{selectedVendor.contactPhone}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Banking Information</Label>
                <div className="text-sm mt-1 p-3 bg-muted rounded-md">
                  <p><strong>Bank:</strong> {selectedVendor.bankingInfo.bankName}</p>
                  <p><strong>Account:</strong> {selectedVendor.bankingInfo.accountNumber}</p>
                  <p><strong>IFSC:</strong> {selectedVendor.bankingInfo.ifscCode}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Added On</Label>
                <p className="text-sm">{formatDate(selectedVendor.createdAt)}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedVendor(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

