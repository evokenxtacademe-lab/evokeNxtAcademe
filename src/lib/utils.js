import { clsx } from 'clsx';

export const cn = (...args) => clsx(...args);

/** Replace {key} placeholders in a template string. */
export const fill = (template, values) =>
  String(template).replace(/\{(\w+)\}/g, (_, k) => (values[k] ?? '').toString());

export const whatsappLink = (number, text) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
