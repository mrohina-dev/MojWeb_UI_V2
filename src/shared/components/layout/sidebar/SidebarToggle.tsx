import { ChevronsLeft, ChevronsRight, Menu } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';
import { useSidebar } from './useSidebar';
import type { SidebarVariant } from './Sidebar.types';
import { cn } from '@/shared/lib/utils';

export interface SidebarToggleProps {
  className?: string;
  onClick?: () => void;
  /**
   * اجبار به نمایش آیکون همبرگری منو (مثلاً مخصوص استفاده در هدر)
   * در صورت مشخص نشدن، در موبایل خودکار `menu` و در دسکتاپ `collapse` خواهد بود.
   */
  variant?: 'default' | 'menu';
  /**
   * تم رنگی سایدبار جهت هماهنگ‌سازی پس‌زمینه، کادر و آیکون دکمه شناور
   */
  sidebarVariant?: SidebarVariant;
}

export function SidebarToggle({
  className,
  onClick,
  variant,
  sidebarVariant = 'default',
}: SidebarToggleProps) {
  const { isCollapsed, toggleSidebar, isMobile } = useSidebar();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      toggleSidebar();
    }
  };

  // تعیین اینکه آیا باید آیکون همبرگری نشان داده شود یا فلش‌های جمع‌شونده
  const isMenuIcon = variant === 'menu' || isMobile;

  const label = isMenuIcon
    ? 'منوی سامانه'
    : isCollapsed
      ? 'باز کردن سایدبار'
      : 'بستن سایدبار';

  // در حالت منو/موبایل: دکمه معمولی بدون بیرون‌زدگی
  if (isMenuIcon) {
    return (
      <SimpleTooltip content={label} side="bottom">
        <Button
          variant="ghost"
          iconOnly
          size="sm"
          onClick={handleClick}
          aria-label={label}
          className={cn(
            sidebarVariant === 'primary' && 'text-white hover:bg-white/10 hover:text-white',
            className
          )}
        >
          <Menu className="size-5" />
        </Button>
      </SimpleTooltip>
    );
  }

  // در حالت دسکتاپ سایدبار: بیرون‌زدگی شناور روی لبه مرزی
  return (
    <SimpleTooltip content={label} side="bottom">
      <Button
        variant={sidebarVariant === "primary" ? "primary" : "ghost"}
        iconOnly
        size="sm"
        onClick={handleClick}
        aria-label={label}
        className={cn(
          // موقعیت شناور دقیقاً روی لبه مرزی سایدبار و صفحه (RTL-safe)
          'absolute top-5 z-50 size-7 rounded-full p-0',
          'rtl:-left-3.5 ltr:-right-3.5',
          'transition-all duration-200 ease-in-out',
          'hover:scale-110 shadow-xs hover:shadow-lg',
          'focus-visible:ring-2 focus-visible:ring-sidebar-ring',

          // استایل هماهنگ با تم Default
          sidebarVariant === 'default' && [
            'bg-sidebar text-sidebar-foreground/80',
            'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          ],

          className
        )}
      >
        {isMenuIcon ? (
          <Menu className="size-5" />
        ) : isCollapsed ? (
          <ChevronsLeft className="size-4.5 rtl:rotate-180 transition-transform duration-200" />
        ) : (
          <ChevronsRight className="size-4.5 rtl:rotate-180 transition-transform duration-200" />
        )}
      </Button>
    </SimpleTooltip>
  );
}
