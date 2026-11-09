import { useCallback, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import AppShell from '../AppShell';
import { userService } from '@/features/auth/api/user.service';

const LOGIN_ROUTE = '/login';

export const GeneralLayout = () => {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = useCallback(async () => {
    try {
      setIsLoggingOut(true);
      await userService.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoggingOut(false);
      navigate(LOGIN_ROUTE, { replace: true });
    }
  }, [navigate]);

  return (
    <AppShell
      showSidebarToggle={false}
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
    >
      <Outlet />
    </AppShell>
  );
};

export default GeneralLayout;
