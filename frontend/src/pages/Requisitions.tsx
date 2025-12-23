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
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Plus,
  FileText,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { mockRequisitions, mockVendors, mockDepartments, formatCurrency, formatDate } from '@/lib/mock-data';
import type { RequisitionStatus } from '@/lib/types';
import { toast } from 'sonner';

const statusConfig: Record<RequisitionStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  draft: { label: 'Draft', variant: 'outline' },
  pending_dept_approval: { label: 'Pending Dept Approval', variant: 'secondary' },
  pending_finance_approval: { label: 'Pending Finance', variant: 'secondary' },
  approved: { label: 'Approved', variant: 'default' },
  rejected: { label: 'Rejected', variant: 'destructive' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
};

export function Requisitions() {
  const { currentUser } = useAuth();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedReq, setSelectedReq] = useState<typeof mockRequisitions[0] | null>(null);
  const [createStep, setCreateStep] = useState(1);

  const activeVendors = mockVendors.filter((v) => v.status === 'active');

  // Filter requisitions based on user role
  const filteredRequisitions = currentUser?.role === 'employee'
    ? mockRequisitions.filter((r) => r.requesterId === currentUser.id)
    : mockRequisitions;

  const handleCreateRequisition = () => {
    toast.success('Requisition created and submitted for approval!');
    setIsCreateDialogOpen(false);
    setCreateStep(1);
  };

  const handleViewDetails = (req: typeof mockRequisitions[0]) => {
    setSelectedReq(req);
    setIsViewDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {currentUser?.role === 'employee' ? 'My Requisitions' : 'All Requisitions'}
          </h1>
          <p className="text-muted-foreground mt-1">
            Create and track purchase requisitions
          </p>
        </div>
        {(currentUser?.role === 'employee' || currentUser?.role === 'dept_head') && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Requisition
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Requisition</DialogTitle>
                <DialogDescription>
                  Step {createStep} of 3: {createStep === 1 ? 'Item Details' : createStep === 2 ? '3-Quote Comparison' : 'Review & Submit'}
                </DialogDescription>
              </DialogHeader>

              {/* Step Indicator */}
              <div className="flex items-center gap-2 py-4">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        step <= createStep
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {step}
                    </div>
                    {step < 3 && (
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Item Details */}
              {createStep === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="department">Department</Label>
                    <select
                      id="department"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      {mockDepartments.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="item-desc">Item Description</Label>
                    <Textarea
                      id="item-desc"
                      placeholder="Describe the items/services you need to procure..."
                      rows={3}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="estimated-cost">Estimated Cost (₹)</Label>
                    <Input id="estimated-cost" type="number" placeholder="100000" />
                  </div>
                </div>
              )}

              {/* Step 2: 3-Quote Comparison */}
              {createStep === 2 && (
                <div className="space-y-6">
                  <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      ⚠️ <strong>3-Quote Rule:</strong> You must provide quotes from at least 3 vendors before selecting one.
                    </p>
                  </div>

                  {['A', 'B', 'C'].map((letter, index) => (
                    <Card key={letter}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Vendor {letter} Quote</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label>Select Vendor</Label>
                            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                              <option value="">Select a vendor...</option>
                              {activeVendors.map((v) => (
                                <option key={v.id} value={v.id}>
                                  {v.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="grid gap-2">
                            <Label>Quoted Amount (₹)</Label>
                            <Input type="number" placeholder="0" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label>Delivery Days</Label>
                            <Input type="number" placeholder="7" />
                          </div>
                          <div className="grid gap-2">
                            <Label>Remarks</Label>
                            <Input placeholder="Any special notes..." />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  <Card className="border-primary">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base text-primary">Select Winning Vendor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-2">
                        <Label>Selected Vendor</Label>
                        <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                          <option value="">Choose the winning vendor...</option>
                          {activeVendors.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Justification</Label>
                        <Textarea
                          placeholder="Explain why this vendor was selected..."
                          rows={2}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Step 3: Review & Submit */}
              {createStep === 3 && (
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Review Your Requisition</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">Department</Label>
                          <p className="font-medium">Engineering</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Estimated Cost</Label>
                          <p className="font-medium">{formatCurrency(850000)}</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Item Description</Label>
                        <p className="font-medium">Dell Latitude 5540 Laptops (10 units)</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Selected Vendor</Label>
                        <p className="font-medium">TechSupply India Pvt Ltd</p>
                      </div>
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          This requisition will be sent to your Department Head for approval.
                          {850000 > 500000 && ' Since the amount exceeds ₹5,00,000, it will also require Finance approval.'}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              <DialogFooter>
                {createStep > 1 && (
                  <Button variant="outline" onClick={() => setCreateStep(createStep - 1)}>
                    Back
                  </Button>
                )}
                {createStep < 3 ? (
                  <Button onClick={() => setCreateStep(createStep + 1)}>
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleCreateRequisition}>
                    Submit Requisition
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Status Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{filteredRequisitions.length}</p>
                <p className="text-xs text-muted-foreground">Total Requisitions</p>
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
                  {filteredRequisitions.filter((r) => r.status.includes('pending')).length}
                </p>
                <p className="text-xs text-muted-foreground">Pending Approval</p>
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
                  {filteredRequisitions.filter((r) => r.status === 'approved').length}
                </p>
                <p className="text-xs text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-2xl font-bold">
                  {filteredRequisitions.filter((r) => r.status === 'draft').length}
                </p>
                <p className="text-xs text-muted-foreground">Drafts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Requisitions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Requisitions
          </CardTitle>
          <CardDescription>
            All purchase requisitions with their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Requester</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequisitions.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-mono text-xs">{req.id.toUpperCase()}</TableCell>
                      <TableCell>
                        <div className="max-w-[200px] truncate" title={req.itemDescription}>
                          {req.itemDescription}
                        </div>
                      </TableCell>
                      <TableCell>{req.requesterName}</TableCell>
                      <TableCell>{req.departmentName}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(req.estimatedCost)}</TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[req.status].variant}>
                          {statusConfig[req.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(req.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(req)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="pending" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Requester</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequisitions
                    .filter((r) => r.status.includes('pending'))
                    .map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs">{req.id.toUpperCase()}</TableCell>
                        <TableCell>{req.itemDescription}</TableCell>
                        <TableCell>{req.requesterName}</TableCell>
                        <TableCell>{formatCurrency(req.estimatedCost)}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{statusConfig[req.status].label}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => handleViewDetails(req)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="approved" className="mt-4">
              <p className="text-muted-foreground text-center py-8">
                {filteredRequisitions.filter((r) => r.status === 'approved').length} approved requisitions
              </p>
            </TabsContent>
            <TabsContent value="draft" className="mt-4">
              <p className="text-muted-foreground text-center py-8">
                {filteredRequisitions.filter((r) => r.status === 'draft').length} draft requisitions
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* View Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Requisition Details</DialogTitle>
            <DialogDescription>{selectedReq?.id.toUpperCase()}</DialogDescription>
          </DialogHeader>
          {selectedReq && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Requester</Label>
                  <p className="font-medium">{selectedReq.requesterName}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Department</Label>
                  <p className="font-medium">{selectedReq.departmentName}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Item Description</Label>
                <p className="font-medium">{selectedReq.itemDescription}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Estimated Cost</Label>
                  <p className="font-medium text-lg">{formatCurrency(selectedReq.estimatedCost)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={statusConfig[selectedReq.status].variant} className="mt-1">
                    {statusConfig[selectedReq.status].label}
                  </Badge>
                </div>
              </div>

              {selectedReq.rfqEntry && (
                <div className="space-y-3">
                  <Label className="text-muted-foreground">3-Quote Comparison</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      selectedReq.rfqEntry.vendorADetails,
                      selectedReq.rfqEntry.vendorBDetails,
                      selectedReq.rfqEntry.vendorCDetails,
                    ].map((quote, index) => (
                      <Card
                        key={index}
                        className={
                          quote.vendorId === selectedReq.rfqEntry?.selectedVendorId
                            ? 'border-primary bg-primary/5'
                            : ''
                        }
                      >
                        <CardContent className="p-3">
                          <p className="font-medium text-sm">{quote.vendorName}</p>
                          <p className="text-lg font-bold">{formatCurrency(quote.quotedAmount)}</p>
                          <p className="text-xs text-muted-foreground">{quote.deliveryDays} days delivery</p>
                          {quote.vendorId === selectedReq.rfqEntry?.selectedVendorId && (
                            <Badge variant="default" className="mt-2">Selected</Badge>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Justification</Label>
                    <p className="text-sm bg-muted p-3 rounded-md">{selectedReq.rfqEntry.justification}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

