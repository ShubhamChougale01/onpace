import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, ApiError } from '../../api'
import { fieldErrors, schemas, type FormKind } from '../../lib/formSchemas'
import { ROUTES } from '../../lib/routes'

type Values = Record<string, string>

/** Shared submit flow: Zod validate → POST → redirect to Thank You; server 422 fields map back onto inputs. */
export function useFormSubmit<V extends Values>(kind: FormKind, initial: V) {
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<V>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  const field = (name: keyof V & string) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
  })

  const focusFirstInvalid = () =>
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (pending) return
    setFormError('')
    const parsed = schemas[kind].safeParse(values)
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      focusFirstInvalid()
      return
    }
    setErrors({})
    setPending(true)
    try {
      await api.submitForm(kind, parsed.data)
      navigate(ROUTES.thankYou)
    } catch (err) {
      if (err instanceof ApiError && err.status === 422 && Object.keys(err.fields).length) {
        setErrors(err.fields)
        focusFirstInvalid()
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      }
      setPending(false)
    }
  }

  return { kind, values, errors, formError, pending, field, onSubmit, formRef }
}
export type FormState<V extends Values = Values> = ReturnType<typeof useFormSubmit<V>>
