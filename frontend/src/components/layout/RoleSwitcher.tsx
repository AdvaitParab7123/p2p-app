import { useAuth, roleDisplayNames, roleColors } from '@/context/AuthContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { UserRole } from '@/lib/types';

const roles: UserRole[] = ['employee', 'dept_head', 'finance', 'vendor'];

export function RoleSwitcher() {
  const { currentUser, switchRole } = useAuth();

  if (!currentUser) return null;

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-800">
      <span className="text-sm text-amber-800 dark:text-amber-200 font-medium">
        🎭 Demo Mode - Switch Role:
      </span>
      <Select value={currentUser.role} onValueChange={(value) => switchRole(value as UserRole)}>
        <SelectTrigger className="w-[180px] h-8 bg-white dark:bg-background">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role} value={role}>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${roleColors[role]}`}>
                {roleDisplayNames[role]}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-xs text-amber-600 dark:text-amber-400">
        Currently: <strong>{currentUser.name}</strong>
      </span>
    </div>
  );
}

