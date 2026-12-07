import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import type { z } from 'zod'
import { ApiError } from '../../api'
import { fieldErrors } from '../../lib/formSchemas'

type Values = Record<string, string | boolean>

/** Zod-validated form: client errors, then server 409/422 `fields` mapped back onto the same inputs. */
export function useAdminForm<V extends Values, S extends z.ZodType>(
  schema: S,
  initial: V,
  submit: (data: z.output<S>) => Promise<unknown>,
  savedInitially = false,
) {
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<V>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [saved, setSaved] = useState(savedInitially)
  const [pending, setPending] = useState(false)

  const setValue = (name: keyof V & string, value: string | boolean) => {
    setSaved(false)
    setValues((v) => ({ ...v, [name]: value }))
  }
  const field = (name: keyof V & string) => ({
    name,
    value: values[name] as string,
    error: errors[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValue(name, e.target.value),
  })
  const focusInvalid = () =>
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (pending) return
    setFormError('')
    setSaved(false)
    const parsed = schema.safeParse(values)
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      focusInvalid()
      return
    }
    setErrors({})
    setPending(true)
    try {
      await submit(parsed.data)
      setSaved(true)
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fields).length) {
        setErrors(err.fields)
        focusInvalid()
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      }
    } finally {
      setPending(false)
    }
  }
  return { values, errors, formError, saved, pending, field, setValue, onSubmit, formRef }
}
export type AdminForm = ReturnType<typeof useAdminForm>
