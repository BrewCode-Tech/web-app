import logoSvg from '../assets/logo.svg?raw'

interface LogoProps {
  /** Height in px; the width follows. */
  size?: number
  className?: string
}

/** Width ÷ height of the viewBox in src/assets/logo.svg. */
const ASPECT = 453 / 96

// The full logo (cup + "Brew Code Tech"), inline so it renders with the first paint and its steam can animate.
// It's hidden from screen readers: give the link around it an aria-label.
function Logo({ size = 40, className = '' }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`block [&>svg]:h-full [&>svg]:w-full ${className}`}
      style={{ height: size, width: Math.round(size * ASPECT) }}
      dangerouslySetInnerHTML={{ __html: logoSvg }}
    />
  )
}

export default Logo
