import { forwardRef } from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import {
  emptyStateDescriptionVariants,
  emptyStateIconVariants,
  emptyStateMessageVariants,
  emptyStateVariants,
} from './empty-state.variants';
import type { EmptyStateProps } from './empty-state.types';

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      message = 'در حال حاضر چیزی برای نمایش وجود ندارد',
      description,
      icon,
      action,
      appearance = 'minimal',
      variant = 'default',
      textVariant = 'default',
      size = 'default',
      className,
      iconClassName,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        dir="rtl"
        role="status"
        aria-live="polite"
        className={cn(
          emptyStateVariants({ appearance, size }),
          className
        )}
        {...props}
      >
        <div className="mx-auto flex max-w-xl flex-col items-center">
          <div
            aria-hidden="true"
            className={cn(
              emptyStateIconVariants({ variant, size }),
              iconClassName
            )}
          >
            {icon ?? <Inbox />}
          </div>

          <p className={cn(emptyStateMessageVariants({ size, textVariant }))}>
            {message}
          </p>

          {description ? (
            <p className={emptyStateDescriptionVariants({ size })}>
              {description}
            </p>
          ) : null}

          {action ? <div className="mt-5">{action}</div> : null}
        </div>
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';

export default EmptyState;
