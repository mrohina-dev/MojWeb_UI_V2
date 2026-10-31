import type { HTMLAttributes } from 'react';
import type { AccountBalanceBadgeVariantProps } from './account-balance-badge.variants';

export interface AccountBalanceBadgeProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'size'>,
    AccountBalanceBadgeVariantProps {
  /** شماره حساب اختیاری جهت نمایش در برچسب */
  accountNumber?: string;
  /** برچسب متنی (پیش‌فرض: مانده حساب) */
  label?: string;
  /** واحد پولی (پیش‌فرض: ریال) */
  currencyUnit?: string;
  /** تابع فراخوانی مانده حساب */
  onFetchBalance?: () => Promise<number>;
  /** کال‌بک تغییر وضعیت دید */
  onVisibilityChange?: (visible: boolean) => void;
}
