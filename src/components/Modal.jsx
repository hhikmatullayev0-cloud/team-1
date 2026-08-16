import { X } from 'lucide-react'

const Modal = ({ open, onClose, title, children, footer }) => {
  if (!open) return null

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button
            className="btn btn-ghost btn-sm btn-circle"
            onClick={onClose}
            aria-label="Yopish"
          >
            <X className="size-5" />
          </button>
        </div>
        {children}
        {footer && <div className="modal-action">{footer}</div>}
      </div>
    </div>
  )
}

export default Modal
