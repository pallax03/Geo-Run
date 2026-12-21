// Glassmorphism bottom sheet overlay for map previews and parameter controls.
export default function BottomSheet({ children, className = '' }) {
  return (
    <div className={`fixed inset-x-0 bottom-0 z-10 mx-auto max-w-[430px] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] ${className}`}>
      <div className="max-h-[70dvh] space-y-3 overflow-y-auto rounded-3xl border border-base-300/60 bg-base-100/90 p-4 shadow-xl backdrop-blur-md transition-all duration-300">
        <div className="mx-auto h-1 w-10 rounded-full bg-base-300" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
