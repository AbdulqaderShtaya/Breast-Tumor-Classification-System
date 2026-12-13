import { HeartPulse } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Brand({ light = false }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? 'brand--light' : ''}`}
      aria-label="Breast Tumor Classification System home"
    >
      <span className="brand__mark">
        <HeartPulse size={25} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="brand__name">
        Breast Tumor<span>Classification System</span>
      </span>
    </Link>
  )
}
