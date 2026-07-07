export const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
export const formatDate = (value?: string | Date) => (value ? new Date(value).toLocaleDateString() : 'N/A');
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const asList = (value: unknown): string[] => (Array.isArray(value) ? value.filter(Boolean).map(String) : []);
