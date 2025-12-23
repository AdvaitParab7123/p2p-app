import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  ShoppingCart,
  Package,
  Receipt,
  Users,
  Wallet,
  ClipboardList,
  Building2,
  LogOut,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth, roleDisplayNames } from '@/context/AuthContext';
import { Badge } from '@/components/ui/badge';

export function AppSidebar() {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const isVendor = currentUser.role === 'vendor';

  // Menu items based on role
  const menuItems = isVendor
    ? [
        { title: 'My Orders', icon: Package, path: '/vendor/orders' },
        { title: 'My Invoices', icon: Receipt, path: '/vendor/invoices' },
      ]
    : [
        { title: 'Dashboard', icon: LayoutDashboard, path: '/' },
        ...(currentUser.role === 'employee' || currentUser.role === 'dept_head'
          ? [{ title: 'My Requisitions', icon: FileText, path: '/requisitions' }]
          : []),
        ...(currentUser.role === 'dept_head'
          ? [{ title: 'Approval Queue', icon: ClipboardList, path: '/approvals' }]
          : []),
        ...(currentUser.role === 'finance'
          ? [
              { title: 'Budgets', icon: Wallet, path: '/budgets' },
              { title: 'Vendors', icon: Building2, path: '/vendors' },
              { title: 'All Requisitions', icon: FileText, path: '/requisitions' },
              { title: 'Approvals', icon: ClipboardList, path: '/approvals' },
            ]
          : []),
        { title: 'Purchase Orders', icon: ShoppingCart, path: '/purchase-orders' },
        { title: 'Invoices', icon: Receipt, path: '/invoices' },
        ...(currentUser.role === 'finance'
          ? [{ title: 'Audit Log', icon: Users, path: '/audit-log' }]
          : []),
      ];

  return (
    <Sidebar className="border-r border-border/40">
      <SidebarHeader className="border-b border-border/40 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            NC
          </div>
          <div>
            <h1 className="text-lg font-semibold">Netcore P2P</h1>
            <p className="text-xs text-muted-foreground">Procure to Pay</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.path)}
                    isActive={location.pathname === item.path}
                    className="cursor-pointer"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/40 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              {currentUser.avatar || currentUser.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser.name}</p>
            <Badge variant="secondary" className="text-xs mt-0.5">
              {roleDisplayNames[currentUser.role]}
            </Badge>
          </div>
          <button
            onClick={logout}
            className="p-2 hover:bg-muted rounded-md transition-colors"
            title="Logout"
          >
            <LogOut className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

