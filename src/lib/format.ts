/** "Rp 2.500.000" — Indonesian rupiah, as in the design. Change the locale/currency here for your store. */
const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });

export const formatPrice = (value: number) => `Rp ${rupiah.format(value)}`;

/** Prefix a path in /public with the configured basePath (next/link and next/image do this themselves). */
export const url = (path = '/') => (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + path;
