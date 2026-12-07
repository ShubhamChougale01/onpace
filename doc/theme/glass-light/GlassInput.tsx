import { forwardRef, useId, type InputHTMLAttributes } from 'react';

export interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/** Inset glass field: darker translucent fill, inner shadow, accent focus glow. */
export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput(
  { label, hint, error, id, className, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const msgId = `${inputId}-msg`;
  const message = error ?? hint;
  return (
    <div className="glass-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        {...rest}
        ref={ref}
        id={inputId}
        className={['glass-input', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? msgId : undefined}
      />
      {message && (
        <span id={msgId} className={`msg${error ? ' err' : ''}`} role={error ? 'alert' : undefined}>
          {message}
        </span>
      )}
    </div>
  );
});
