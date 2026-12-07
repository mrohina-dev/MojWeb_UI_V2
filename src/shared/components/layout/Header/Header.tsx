import { Bell, LogOut, MessageSquare } from 'lucide-react';

import logoImg from '@/assets/images/logo2.svg';
import { ThemeToggle } from '@/shared/components/common/theme-toggle/ThemeToggle';
import { SidebarToggle } from '@/shared/components/layout/sidebar/SidebarToggle';
import Badge from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';
import { cn } from '@/shared/lib/utils';

import type { HeaderLogo, HeaderProps } from './Header.types';
import {
  headerActionButtonVariants,
  headerDividerVariants,
  headerLogoutButtonVariants,
  headerTitleVariants,
  headerVariants,
} from './Header.variants';

const defaultLogo: HeaderLogo = {
  src: logoImg,
  alt: 'لوگوی بانک صادرات ایران',
};

const Header = ({
  variant = 'default',
  title = 'بانک صادرات ایران',
  logo,
  dir,
  actions,
  showSidebarToggle = false,
  hasSidebar = false,
  unreadNotificationsCount = 0,
  unreadMessagesCount = 0,
  className,
  onSidebarToggle,
  onNotificationsClick,
  onMessagesClick,
  onLogout,
}: HeaderProps) => {
  const {
    themeToggle = true,
    notifications = true,
    messages = true,
    logout = true,
  } = actions ?? {};

  const resolvedLogo = logo === undefined ? defaultLogo : logo;
  const hasPrimaryActions = themeToggle || notifications || messages;
  const actionButtonClassName = headerActionButtonVariants({ variant });

  return (
    <header dir={dir} className={cn(headerVariants({ variant }), className)}>
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        {(showSidebarToggle || hasSidebar) && (
          <SidebarToggle
            variant="menu"
            className={cn(
              'shrink-0',
              !showSidebarToggle && 'md:hidden',
              actionButtonClassName,
            )}
            onClick={onSidebarToggle}
          />
        )}

        {resolvedLogo && (
          resolvedLogo.monochrome ? (
            <span
              role={resolvedLogo.alt ? 'img' : undefined}
              aria-label={resolvedLogo.alt || undefined}
              aria-hidden={!resolvedLogo.alt || undefined}
              className="size-7 shrink-0 bg-current"
              style={{
                maskImage: `url("${resolvedLogo.src}")`,
                maskPosition: 'center',
                maskRepeat: 'no-repeat',
                maskSize: 'contain',
              }}
            />
          ) : (
            <div
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-md',
                logo === undefined && 'shadow-xs',
                logo === undefined && variant === 'primary' && 'bg-white p-0.75',
              )}
            >
              <img
                src={resolvedLogo.src}
                alt={resolvedLogo.alt}
                className="size-full object-contain"
              />
            </div>
          )
        )}

        {title != null && (
          <div className={cn('min-w-0 truncate', headerTitleVariants({ variant }))}>
            {title}
          </div>
        )}
      </div>

      {(hasPrimaryActions || logout) && (
        <div className="flex shrink-0 items-center gap-1.5">
          {themeToggle && <ThemeToggle className={actionButtonClassName} />}

          {notifications && (
            <SimpleTooltip content="اعلان‌ها" side="bottom">
              <Button
                variant="ghost"
                iconOnly
                aria-label="اعلان‌ها"
                className={cn('relative', actionButtonClassName)}
                onClick={onNotificationsClick}
              >
                <Bell />
                <Badge
                  count={unreadNotificationsCount}
                  variant="destructive"
                  placement="top-end"
                />
              </Button>
            </SimpleTooltip>
          )}

          {messages && (
            <SimpleTooltip content="پیام‌ها" side="bottom">
              <Button
                variant="ghost"
                iconOnly
                aria-label="پیام‌ها"
                className={cn('relative', actionButtonClassName)}
                onClick={onMessagesClick}
              >
                <MessageSquare />
                <Badge
                  count={unreadMessagesCount}
                  variant="info"
                  placement="top-end"
                />
              </Button>
            </SimpleTooltip>
          )}

          {hasPrimaryActions && logout && (
            <div
              className={headerDividerVariants({ variant })}
              aria-hidden="true"
            />
          )}

          {logout && (
            <SimpleTooltip content="خروج از حساب" side="bottom">
              <Button
                variant="ghost"
                iconOnly
                aria-label="خروج از حساب"
                className={headerLogoutButtonVariants({ variant })}
                onClick={onLogout}
              >
                <LogOut />
              </Button>
            </SimpleTooltip>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
