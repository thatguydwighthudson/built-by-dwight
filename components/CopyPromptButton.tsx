'use client'

import { useState } from 'react'

export default function CopyPromptButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      className="copy-prompt-btn"
      onClick={handleCopy}
      aria-label={copied ? 'Prompt copied' : 'Copy prompt'}
    >
      <i className={copied ? 'ti ti-check' : 'ti ti-copy'} />
      {copied ? 'Copied' : 'Copy prompt'}
    </button>
  )
}
