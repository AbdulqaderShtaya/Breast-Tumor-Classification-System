import { Link } from 'react-router-dom'

export default function Button({
  children,
  to,
  icon: Icon,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const content = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
    </>
  )
  const classes = `button button--${variant} ${className}`.trim()
  return to ? (
    <Link className={classes} to={to} {...props}>
      {content}
    </Link>
  ) : (
    <button className={classes} type={type} {...props}>
      {content}
    </button>
  )
}
