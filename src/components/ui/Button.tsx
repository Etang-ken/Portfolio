import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

type Variant = 'primary' | 'ghost';
const cls = (v: Variant) => `${styles.btn} ${v === 'primary' ? styles.primary : ''}`;

export function Button({ variant = 'ghost', ...props }: { variant?: Variant } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className={cls(variant)} />;
}

export function ButtonLink({ variant = 'ghost', children, ...props }: { variant?: Variant; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} className={cls(variant)}>{children}</a>;
}
