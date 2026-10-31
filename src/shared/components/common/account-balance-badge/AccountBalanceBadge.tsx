import { useState, forwardRef } from 'react';
import { Eye, EyeOff, Wallet } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { formatPrice } from '@/shared/lib/formatters';
import { Button } from '@/shared/components/ui/button';
import { accountBalanceBadgeVariants } from './account-balance-badge.variants';
import type { AccountBalanceBadgeProps } from './account-balance-badge.types';
import sharedService from '@/shared/services/api/shared.service';

export const AccountBalanceBadge = forwardRef<HTMLDivElement, AccountBalanceBadgeProps>(
  (
    {
      className,
      variant,
      outline,
      size,
      accountNumber,
      label = 'مانده حساب',
      currencyUnit = 'ریال',
      onFetchBalance,
      onVisibilityChange,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const [balance, setBalance] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const executeFetch = async () => {
      setIsLoading(true);
      try {
        let numericBalance: number;

        if (onFetchBalance) {
          numericBalance = await onFetchBalance();
        } else {
          const rawResponse = await sharedService.getAccountBalance();
          const rawValue =
            typeof rawResponse === 'string'
              ? rawResponse
              : (rawResponse as { data?: string })?.data ?? String(rawResponse);

          const sanitizedValue = String(rawValue).replace(/,/g, '').trim();
          numericBalance = Number(sanitizedValue);
        }

        if (!Number.isNaN(numericBalance)) {
          setBalance(numericBalance);
          setIsVisible(true);
          onVisibilityChange?.(true);
        }
      } catch {
        // مدیریت خطا در لایه کلاینت HTTP سراسری
      } finally {
        setIsLoading(false);
      }
    };

    const handleToggle = () => {
      if (isLoading) return;

      if (!isVisible) {
        // فچ تازه در هر بار باز کردن دید
        void executeFetch();
      } else {
        // بستن و ریست مقدار مانده برای دریافت دیتای بروز در دفعه بعد
        setIsVisible(false);
        setBalance(null);
        onVisibilityChange?.(false);
      }
    };

    return (
      <div
        ref={ref}
        dir="rtl"
        className={cn(
          accountBalanceBadgeVariants({ variant, outline, size, className })
        )}
        {...props}
      >
        {/* آیکون و عنوان حساب */}
        <div className="flex items-center gap-1.5 shrink-0 opacity-80">
          <Wallet className="size-4 shrink-0 text-current" />
          <span className="text-xs font-medium text-current">
            {accountNumber ? `${label} (${accountNumber}):` : `${label}:`}
          </span>
        </div>

        {/* بخش نمایش مانده / ستاره‌ها با رنگ همخوان با واریانت */}
        <div className="flex items-center justify-center min-w-36 px-1">
          {isVisible && balance !== null ? (
            <div className="flex items-baseline gap-1 text-current animate-in fade-in zoom-in-95 duration-150">
              <span className="font-semibold tracking-tight tabular-nums text-sm">
                {formatPrice(balance)}
              </span>
              <span className="text-[11px] font-normal opacity-75">
                {currencyUnit}
              </span>
            </div>
          ) : (
            <span className="font-mono text-base tracking-widest text-current opacity-40 pt-0.5 leading-none select-none">
              •••••••••••••
            </span>
          )}
        </div>

        {/* دکمه چشم برای تاگل دید مانده */}
        <Button
          variant="ghost"
          size="xs"
          iconOnly
          shape="circle"
          loading={isLoading}
          onClick={handleToggle}
          aria-label={isVisible ? 'مخفی‌سازی موجودی' : 'مشاهده موجودی'}
          title={isVisible ? 'مخفی‌سازی موجودی' : 'مشاهده موجودی'}
          className="text-current opacity-70 hover:opacity-100 hover:bg-current/10 active:scale-95 transition-all"
          iconStart={
            isVisible ? (
              <EyeOff className="size-3.5" />
            ) : (
              <Eye className="size-3.5" />
            )
          }
        />
      </div>
    );
  }
);

AccountBalanceBadge.displayName = 'AccountBalanceBadge';

export default AccountBalanceBadge;
