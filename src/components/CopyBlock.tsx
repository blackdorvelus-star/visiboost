import { useState } from 'react'
import type { KitItem } from '../lib/generator'

/** Bloc de texte généré avec bouton copier et compteur de caractères. */
export function CopyBlock({ item }: { item: KitItem }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback pour les contextes sans clipboard API
      const ta = document.createElement('textarea')
      ta.value = item.content
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const overLimit = item.maxChars != null && item.content.length > item.maxChars

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-semibold text-slate-100">{item.title}</h4>
          <p className="text-xs text-slate-400">{item.hint}</p>
        </div>
        <button
          onClick={copy}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            copied
              ? 'bg-emerald-500/20 text-emerald-300'
              : 'bg-brand-600 text-white hover:bg-brand-500'
          }`}
        >
          {copied ? '✓ Copié !' : 'Copier'}
        </button>
      </div>
      <pre className="whitespace-pre-wrap rounded-lg bg-slate-950/80 p-3 font-sans text-sm leading-relaxed text-slate-300">
        {item.content}
      </pre>
      {item.maxChars != null && (
        <p
          className={`mt-1 text-right text-xs ${
            overLimit ? 'text-red-400' : 'text-slate-500'
          }`}
        >
          {item.content.length}/{item.maxChars} caractères
        </p>
      )}
    </div>
  )
}
