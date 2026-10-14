import { ChevronsLeft, ChevronsRight, Menu } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/components/ui/button';
import { SimpleTooltip } from '@/shared/components/ui/tooltip';
import { useSidebar } from './useSidebar';

interface SidebarToggleProps {
  className?: string;
  onClick?: () => void;
  /**
   * اجبار به نمایش آیکون همبرگری منو (مثلاً مخصوص استفاده در هدر)
   * در صورت مشخص نشدن، در موبایل خودکار `menu` و در دسکتاپ `collapse` با لبه شناور خواهد بود.
   */
  variant?: 'default' | 'menu';
}

export function SidebarToggle({
  className,
  onClick,
  variant,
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
          className={className}
        >
          <Menu className="size-5" />
        </Button>
      </SimpleTooltip>
    );
  }

  // در حالت دسکتاپ سایدبار: بیرون‌زدگی شناور روی لبه مرزی
  return (
    <SimpleTooltip content={label} side={isCollapsed ? 'left' : 'bottom'}>
      <Button
        variant="ghost"
        iconOnly
        onClick={handleClick}
        aria-label={label}
        className={cn(
          // موقعیت شناور دقیقاً روی لبه مرزی سایدبار و صفحه (RTL-safe)
          'absolute top-5 z-50 size-7 rounded-full p-0',
          'rtl:-left-2.5 ltr:-right-2.5',
          // استایل بدنه بیرون‌زده: بردر، پس‌زمینه سایدبار و سایه سه‌بعدی نرم
          'bg-sidebar text-sidebar-foreground/80 backdrop-blur-xs',
          'transition-all duration-200 ease-in-out',
          'hover:scale-110 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-lg',
          'focus-visible:ring-2 focus-visible:ring-sidebar-ring',
          className
        )}
      >
        {isCollapsed ? (
          <ChevronsRight className="size-3.5 rtl:rotate-180 transition-transform duration-200" />
        ) : (
          <ChevronsLeft className="size-3.5 rtl:rotate-180 transition-transform duration-200" />
        )}
      </Button>
    </SimpleTooltip>
  );
}
