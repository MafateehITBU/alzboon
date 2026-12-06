'use client'

import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CsvImportExport({ exportHref, importAction, entityLabel = 'records' }) {
  const router = useRouter()
  const formRef = useRef(null)
  const inputRef = useRef(null)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [tone, setTone] = useState('success')

  function onPickFile() {
    if (pending) return
    inputRef.current?.click()
  }

  function onFileChange(event) {
    const file = event.target.files?.[0]
    if (!file || pending) return
    formRef.current?.requestSubmit()
  }

  async function onImport(formData) {
    setPending(true)
    setMessage('')
    try {
      const result = await importAction(formData)
      if (!result?.ok) {
        setTone('danger')
        setMessage(result?.message || `Could not import ${entityLabel}.`)
        return
      }
      setTone('success')
      setMessage(result.message)
      router.refresh()
    } catch (error) {
      console.error(error)
      const raw = String(error?.message || '')
      setTone('danger')
      setMessage(
        /unexpected end of form|body|size|too large/i.test(raw)
          ? `Import failed. The CSV may be too large — try a smaller file or remove embedded images.`
          : `Could not import ${entityLabel}.`,
      )
    } finally {
      setPending(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="inline-flex overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(1,19,32,0.04)]">
        <a
          href={exportHref}
          className="inline-flex min-h-11 items-center gap-2 border-e border-line px-4 font-jakarta text-sm font-semibold text-ink transition-colors hover:bg-cream/80 hover:text-teal"
        >
          <Download aria-hidden="true" size={16} />
          Export
        </a>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 px-4 font-jakarta text-sm font-semibold text-ink transition-colors hover:bg-cream/80 hover:text-teal disabled:opacity-60"
          onClick={onPickFile}
          disabled={pending}
        >
          <Upload aria-hidden="true" size={16} />
          {pending ? 'Importing…' : 'Import'}
        </button>
        <form ref={formRef} className="hidden" action={onImport}>
          <input
            ref={inputRef}
            type="file"
            name="file"
            accept=".csv,text/csv"
            onChange={onFileChange}
          />
        </form>
      </div>
      {message ? (
        <p
          role="status"
          className={`max-w-xl font-jakarta text-xs leading-5 ${tone === 'success' ? 'text-success' : 'text-danger'}`}
        >
          {message}
        </p>
      ) : null}
    </div>
  )
}
