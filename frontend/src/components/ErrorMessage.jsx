import { CircleAlert } from 'lucide-react'

export default function ErrorMessage({ title, children, id }) {
  return (
    <div className="error-message" role="alert" id={id}>
      <CircleAlert size={20} aria-hidden="true" />
      <div>
        <strong>{title}</strong>
        {children && <p>{children}</p>}
      </div>
    </div>
  )
}
