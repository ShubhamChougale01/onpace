import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Common = { kind?: 'primary' | 'ghost'; children?: ReactNode };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function GlassButton(props: AsButton | AsLink) {
  const { kind = 'primary', children, className, ...rest } = props;
  const cls = ['glass-btn', className].filter(Boolean).join(' ');
  if ('href' in rest && rest.href) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls} data-kind={kind}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={cls} data-kind={kind}>
      {children}
    </button>
  );
}
