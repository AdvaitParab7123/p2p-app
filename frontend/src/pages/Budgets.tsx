import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
import { Plus, Pencil, Wallet } from 'lucide-react';
import { mockBudgetLedgers, mockDepartments, formatCurrency, calculateBudgetStats } from '@/lib/mock-data';
import { toast } from 'sonner';

export function Budgets() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const budgetStats = calculateBudgetStats();

  // Combine budget with department info
  const budgetData = mockBudgetLedgers.map((budget) => {
    const dept = mockDepartments.find((d) => d.id === budget.departmentId);
    const available = budget.totalBudget - budget.amountCommitted - budget.amountSpent;
    const utilizationPercent = ((budget.amountSpent + budget.amountCommitted) / budget.totalBudget) * 100;
    
    return {
      ...budget,
      departmentName: dept?.name || 'Unknown',
      available,
      utilizationPercent,
    };
  });

  const handleAllocateBudget = () => {
    toast.success('Budget allocated successfully!');
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budget Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage department budgets for FY 2025
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Allocate Budget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Allocate Budget</DialogTitle>
              <DialogDescription>
                Add or modify budget allocation for a department.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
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
                <Label htmlFor="amount">Budget Amount (₹)</Label>
                <Input id="amount" type="number" placeholder="5000000" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="fiscal-year">Fiscal Year</Label>
                <Input id="fiscal-year" type="number" defaultValue={2025} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAllocateBudget}>Allocate</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetStats.totalBudget)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Amount Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(budgetStats.totalSpent)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((budgetStats.totalSpent / budgetStats.totalBudget) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Amount Committed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {formatCurrency(budgetStats.totalCommitted)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Reserved for approved POs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Available Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(budgetStats.availableBudget)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Ready to allocate</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Department Budgets
          </CardTitle>
          <CardDescription>
            Budget allocation and utilization by department
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead>Total Budget</TableHead>
                <TableHead>Spent</TableHead>
                <TableHead>Committed</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Utilization</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {budgetData.map((budget) => (
                <TableRow key={budget.id}>
                  <TableCell className="font-medium">{budget.departmentName}</TableCell>
                  <TableCell>{formatCurrency(budget.totalBudget)}</TableCell>
                  <TableCell className="text-red-600">
                    {formatCurrency(budget.amountSpent)}
                  </TableCell>
                  <TableCell className="text-amber-600">
                    {formatCurrency(budget.amountCommitted)}
                  </TableCell>
                  <TableCell className="text-green-600">
                    {formatCurrency(budget.available)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={budget.utilizationPercent} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground">
                        {budget.utilizationPercent.toFixed(0)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Budget Health Indicators */}
      <div className="grid gap-4 md:grid-cols-3">
        {budgetData.map((budget) => {
          const healthStatus =
            budget.utilizationPercent < 50
              ? 'healthy'
              : budget.utilizationPercent < 80
              ? 'warning'
              : 'critical';
          
          return (
            <Card key={budget.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{budget.departmentName}</CardTitle>
                  <Badge
                    variant={
                      healthStatus === 'healthy'
                        ? 'default'
                        : healthStatus === 'warning'
                        ? 'secondary'
                        : 'destructive'
                    }
                  >
                    {healthStatus === 'healthy'
                      ? 'Healthy'
                      : healthStatus === 'warning'
                      ? 'Monitor'
                      : 'Critical'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Progress
                    value={budget.utilizationPercent}
                    className={`h-3 ${
                      healthStatus === 'critical' ? '[&>div]:bg-red-500' : ''
                    }`}
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {formatCurrency(budget.available)} available
                    </span>
                    <span className="font-medium">
                      {budget.utilizationPercent.toFixed(0)}% used
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

