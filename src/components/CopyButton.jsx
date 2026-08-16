import { Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import useStore from '../store/useStore'

const CopyButton = ({ text, label, className = '' }) => {
  const { t } = useTranslation()
  const showToast = useStore((s) => s.showToast)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    showToast(t('common.copied'))
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 transition-colors ${className}`}
      aria-label={label ?? t('common.copy')}
      title={label ?? t('common.copy')}
    >
      {copied ? (
        <Check className="size-4 text-success" />
      ) : (
        <Copy className="size-4" />
      )}
      {label}
    </button>
  )
}

export default CopyButton
