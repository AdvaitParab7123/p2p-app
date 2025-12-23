import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Wallet,
  TrendingUp,
  FileText,
  ShoppingCart,
  Receipt,
  Building2,
  Clock,
  CheckCircle,
} from 'lucide-react';
import {
  mockBudgetLedgers,
  mockRequisitions,
  mockPurchaseOrders,
  mockInvoices,
  mockVendors,
  mockDepartments,
  calculateBudgetStats,
  formatCurrency,
  formatDate,
} from '@/lib/mock-data';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, Cell, PieChart, Pie } from 'recharts';

// Stats Card Component
function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: number; label: string };
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        {trend && (
          <div className="flex items-center mt-2">
            <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
            <span className="text-xs text-green-600">+{trend.value}% {trend.label}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Budget Chart Data
function getBudgetChartData() {
  return mockDepartments.map((dept) => {
    const budget = mockBudgetLedgers.find((b) => b.departmentId === dept.id);
    return {
      name: dept.name.length > 10 ? dept.name.substring(0, 10) + '...' : dept.name,
      fullName: dept.name,
      total: budget ? budget.totalBudget / 100000 : 0,
      spent: budget ? budget.amountSpent / 100000 : 0,
      committed: budget ? budget.amountCommitted / 100000 : 0,
    };
  });
}

// Status distribution for pie chart
function getStatusDistribution() {
  const statusCounts = {
    draft: 0,
    pending: 0,
    approved: 0,
    completed: 0,
  };

  mockRequisitions.forEach((req) => {
    if (req.status === 'draft') statusCounts.draft++;
    else if (req.status.includes('pending')) statusCounts.pending++;
    else if (req.status === 'approved') statusCounts.approved++;
  });

  mockPurchaseOrders.forEach((po) => {
    if (po.status === 'closed') statusCounts.completed++;
  });

  return [
    { name: 'Draft', value: statusCounts.draft, fill: 'hsl(var(--chart-1))' },
    { name: 'Pending', value: statusCounts.pending, fill: 'hsl(var(--chart-2))' },
    { name: 'Approved', value: statusCounts.approved, fill: 'hsl(var(--chart-3))' },
    { name: 'Completed', value: statusCounts.completed, fill: 'hsl(var(--chart-4))' },
  ];
}

export function Dashboard() {
  const { currentUser } = useAuth();
  const budgetStats = calculateBudgetStats();

  const pendingApprovals = mockRequisitions.filter(
    (r) => r.status === 'pending_dept_approval' || r.status === 'pending_finance_approval'
  ).length;

  const activeVendors = mockVendors.filter((v) => v.status === 'active').length;
  const pendingInvoices = mockInvoices.filter(
    (i) => i.status === 'submitted' || i.status === 'service_verified'
  ).length;

  const budgetChartData = getBudgetChartData();
  const statusData = getStatusDistribution();

  const chartConfig = {
    total: { label: 'Total Budget', color: 'hsl(var(--chart-1))' },
    spent: { label: 'Spent', color: 'hsl(var(--chart-2))' },
    committed: { label: 'Committed', color: 'hsl(var(--chart-3))' },
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {currentUser?.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your procurement today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Budget"
          value={formatCurrency(budgetStats.totalBudget)}
          description="FY 2025 allocated"
          icon={Wallet}
        />
        <StatsCard
          title="Available Balance"
          value={formatCurrency(budgetStats.availableBudget)}
          description={`${((budgetStats.availableBudget / budgetStats.totalBudget) * 100).toFixed(1)}% remaining`}
          icon={TrendingUp}
        />
        <StatsCard
          title="Pending Approvals"
          value={pendingApprovals}
          description="Requisitions awaiting approval"
          icon={Clock}
        />
        <StatsCard
          title="Pending Invoices"
          value={pendingInvoices}
          description="Invoices to process"
          icon={Receipt}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Budget by Department Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Budget by Department</CardTitle>
            <CardDescription>Total vs Spent vs Committed (in Lakhs ₹)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={budgetChartData} layout="vertical">
                <XAxis type="number" tickFormatter={(v) => `₹${v}L`} />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) => [`₹${value}L`, name]}
                    />
                  }
                />
                <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                <Bar dataKey="spent" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
                <Bar dataKey="committed" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Workflow Status</CardTitle>
            <CardDescription>Distribution of requisitions and orders</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Active Vendors"
          value={activeVendors}
          description={`${mockVendors.length} total vendors`}
          icon={Building2}
        />
        <StatsCard
          title="Active POs"
          value={mockPurchaseOrders.filter((po) => po.status !== 'closed').length}
          description="Purchase orders in progress"
          icon={ShoppingCart}
        />
        <StatsCard
          title="Total Requisitions"
          value={mockRequisitions.length}
          description="This fiscal year"
          icon={FileText}
        />
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates across all modules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRequisitions.slice(0, 3).map((req) => (
              <div key={req.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{req.itemDescription}</p>
                  <p className="text-xs text-muted-foreground">
                    {req.requesterName} • {req.departmentName} • {formatDate(req.createdAt)}
                  </p>
                </div>
                <Badge
                  variant={
                    req.status === 'approved'
                      ? 'default'
                      : req.status.includes('pending')
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {req.status.replace(/_/g, ' ')}
                </Badge>
              </div>
            ))}

            {mockPurchaseOrders.slice(0, 2).map((po) => (
              <div key={po.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{po.poNumber}</p>
                  <p className="text-xs text-muted-foreground">
                    {po.vendorName} • {formatCurrency(po.totalAmount)} • {formatDate(po.createdAt)}
                  </p>
                </div>
                <Badge
                  variant={po.status === 'closed' ? 'default' : 'secondary'}
                >
                  {po.status.replace(/_/g, ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

