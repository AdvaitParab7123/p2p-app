import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { Dashboard } from '@/pages/Dashboard';
import { Budgets } from '@/pages/Budgets';
import { Vendors } from '@/pages/Vendors';
import { Requisitions } from '@/pages/Requisitions';
import { Approvals } from '@/pages/Approvals';
import { PurchaseOrders } from '@/pages/PurchaseOrders';
import { Invoices } from '@/pages/Invoices';
import { AuditLog } from '@/pages/AuditLog';
import { VendorOrders, VendorInvoices } from '@/pages/VendorPortal';

// Protected route wrapper based on role
function ProtectedRoute({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode; 
  allowedRoles?: string[];
}) {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Redirect based on role
function RoleBasedRedirect() {
  const { currentUser } = useAuth();
  
  if (currentUser?.role === 'vendor') {
    return <Navigate to="/vendor/orders" replace />;
  }
  
  return <Dashboard />;
}

function AppRoutes() {
  const { currentUser } = useAuth();
  const isVendor = currentUser?.role === 'vendor';

  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Default route - redirect based on role */}
        <Route path="/" element={<RoleBasedRedirect />} />

        {/* Internal user routes */}
        {!isVendor && (
          <>
            <Route path="/budgets" element={
              <ProtectedRoute allowedRoles={['finance']}>
                <Budgets />
              </ProtectedRoute>
            } />
            <Route path="/vendors" element={
              <ProtectedRoute allowedRoles={['finance']}>
                <Vendors />
              </ProtectedRoute>
            } />
            <Route path="/requisitions" element={<Requisitions />} />
            <Route path="/approvals" element={
              <ProtectedRoute allowedRoles={['dept_head', 'finance']}>
                <Approvals />
              </ProtectedRoute>
            } />
            <Route path="/purchase-orders" element={<PurchaseOrders />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/audit-log" element={
              <ProtectedRoute allowedRoles={['finance']}>
                <AuditLog />
              </ProtectedRoute>
            } />
          </>
        )}

        {/* Vendor portal routes */}
        <Route path="/vendor/orders" element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <VendorOrders />
          </ProtectedRoute>
        } />
        <Route path="/vendor/invoices" element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <VendorInvoices />
          </ProtectedRoute>
        } />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
