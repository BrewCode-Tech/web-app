export interface Screen {
  /** Path under /public. */
  src: string
  alt: string
  width: number
  height: number
}

interface FrameProps {
  screen: Screen
  className?: string
  /** Load right away. Use only for images visible before scrolling. */
  eager?: boolean
}

function ScreenImage({ screen, eager, className }: FrameProps) {
  return <img {...screen} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`block h-auto w-full ${className}`} />
}

/** A phone outline around a full-height app screenshot. Set the width with `className`. */
export function PhoneFrame({ screen, className = '', eager = false }: FrameProps) {
  return (
    <div className={`relative rounded-[13%/6%] border border-white/15 bg-[#111] p-[2%] shadow-2xl shadow-black/40 ${className}`}>
      <ScreenImage screen={screen} eager={eager} className="rounded-[11.5%/5.3%]" />
      <span aria-hidden="true" className="absolute left-1/2 top-[2.6%] h-[2.6%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
    </div>
  )
}

/** A plain browser window around a web app screenshot. */
export function BrowserFrame({ screen, className = '', eager = false }: FrameProps) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line/10 bg-white ${className}`}>
      <div aria-hidden="true" className="flex gap-1.5 border-b border-black/10 bg-[#ECE7DF] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-black/20" />
        <span className="h-2 w-2 rounded-full bg-black/20" />
        <span className="h-2 w-2 rounded-full bg-black/20" />
      </div>
      <ScreenImage screen={screen} eager={eager} className="" />
    </div>
  )
}
