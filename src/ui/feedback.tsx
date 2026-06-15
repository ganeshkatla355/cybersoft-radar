import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'

/* ── Toasts ──────────────────────────────────────────────────────────────── */
export type ToastTone = 'success' | 'info' | 'warning' | 'error'
interface Toast {
  id: number
  message: string
  tone: ToastTone
}
const TONE_BORDER: Record<ToastTone, string> = {
  success: 'border-l-success',
  info: 'border-l-primary',
  warning: 'border-l-warning',
  error: 'border-l-error',
}
const TONE_ICON: Record<ToastTone, string> = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' }

/* ── Modal ───────────────────────────────────────────────────────────────── */
interface ModalState {
  title: string
  body: ReactNode
  footer?: ReactNode
}

interface UICtx {
  toast: (message: string, tone?: ToastTone) => void
  openModal: (title: string, body: ReactNode, footer?: ReactNode) => void
  closeModal: () => void
}
const Ctx = createContext<UICtx>({ toast: () => {}, openModal: () => {}, closeModal: () => {} })

export const useToast = () => useContext(Ctx).toast
export const useModal = () => {
  const { openModal, closeModal } = useContext(Ctx)
  return { open: openModal, close: closeModal }
}

let counter = 0

export function UIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const [modal, setModal] = useState<ModalState | null>(null)

  const toast = useCallback((message: string, tone: ToastTone = 'info') => {
    const id = ++counter
    setToasts((t) => [...t, { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000)
  }, [])

  const openModal = useCallback(
    (title: string, body: ReactNode, footer?: ReactNode) => setModal({ title, body, footer }),
    []
  )
  const closeModal = useCallback(() => setModal(null), [])

  return (
    <Ctx.Provider value={{ toast, openModal, closeModal }}>
      {children}

      {/* Toast host */}
      <div className="pointer-events-none fixed right-4 top-4 z-[9999] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex max-w-xs items-center gap-2 rounded-xl border border-grey/20 border-l-[3px] bg-white px-3.5 py-2.5 text-sm shadow-lg ${TONE_BORDER[t.tone]}`}
          >
            <span className="text-base">{TONE_ICON[t.tone]}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Modal host */}
      {modal && (
        <div
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/45 p-5"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl" role="dialog" aria-modal="true">
            <div className="flex items-center justify-between border-b border-grey/20 px-5 py-3.5">
              <h3 className="text-base font-bold text-secondary">{modal.title}</h3>
              <button onClick={closeModal} aria-label="Close" className="grid h-7 w-7 place-items-center rounded-md text-text-secondary hover:bg-light-grey">✕</button>
            </div>
            <div className="px-5 py-5">{modal.body}</div>
            {modal.footer && (
              <div className="flex justify-end gap-2 border-t border-grey/20 px-5 py-3">{modal.footer}</div>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  )
}
