/**
 * شبیه‌سازی تاخیر شبکه برای واقعی‌تر شدن ماک‌ها در محیط توسعه
 */
export const delay = (ms = 350): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
