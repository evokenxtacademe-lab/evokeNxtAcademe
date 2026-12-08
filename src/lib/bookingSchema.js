import { z } from 'zod';
import { getBooking } from '@/lib/data';

const { errors, levels, modes } = getBooking();

/** Strips spaces, dashes and an optional +91 / 91 / 0 prefix. */
export const normalisePhone = (value = '') => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

export const bookingSchema = z.object({
  name: z.string().trim().min(1, errors.nameRequired).min(2, errors.nameShort).max(80),
  phone: z
    .string()
    .trim()
    .min(1, errors.phoneRequired)
    .refine((v) => /^[6-9]\d{9}$/.test(normalisePhone(v)), errors.phoneInvalid),
  level: z.enum(levels, { errorMap: () => ({ message: errors.level }) }),
  mode: z.enum(modes, { errorMap: () => ({ message: errors.mode }) }),
});
