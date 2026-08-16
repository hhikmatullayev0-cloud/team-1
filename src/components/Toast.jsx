import { CheckCircle2 } from 'lucide-react'
import useStore from '../store/useStore'

const Toast = () => {
  const toast = useStore((s) => s.toast)

  if (!toast) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-5 py-2.5 text-sm font-medium shadow-2xl">
        <CheckCircle2 className="size-4 text-success" />
        {toast}
      </div>
    </div>
  )
}

export default Toast
