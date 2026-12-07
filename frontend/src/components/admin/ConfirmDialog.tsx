import { useEffect, useId, useRef, type KeyboardEvent } from 'react'

/**
 * Modal confirmation for destructive actions. Focus starts on Cancel (the safe choice), Tab stays inside,
 * Escape cancels, and focus returns to whatever opened it.
 */
export function ConfirmDialog({
  title, body, confirmLabel, onConfirm, onCancel, busy = false,
}: { title: string; body: string; confirmLabel: string; onConfirm: () => void; onCancel: () => void; busy?: boolean }) {
  const id = useId()
  const cancel = useRef<HTMLButtonElement>(null)
  const confirm = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    cancel.current?.focus()
    return () => opener?.focus?.()
  }, [])

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') { e.stopPropagation(); onCancel() }
    if (e.key === 'Tab') {
      const [first, last] = [cancel.current, confirm.current]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4" onKeyDown={onKey}>
      <div role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} className="w-full max-w-md rounded-xl2 bg-surface p-6 shadow-[var(--shadow-lift)]">
        <h2 id={`${id}-t`} className="text-xl font-extrabold">{title}</h2>
        <p id={`${id}-d`} className="mt-2 text-muted">{body}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button ref={cancel} type="button" onClick={onCancel} className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold hover:bg-surface-2">Cancel</button>
          <button ref={confirm} type="button" onClick={onConfirm} disabled={busy} className="inline-flex min-h-11 items-center rounded-full bg-danger px-6 font-semibold text-bg disabled:opacity-60">
            {busy ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
