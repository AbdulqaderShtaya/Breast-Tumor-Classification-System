import { ShieldCheck } from 'lucide-react'

export default function MedicalDisclaimer({ compact = false }) {
  return (
    <aside
      className={`medical-disclaimer ${compact ? 'medical-disclaimer--compact' : ''}`}
      aria-label="Educational medical disclaimer"
    >
      <ShieldCheck size={23} aria-hidden="true" />
      <div>
        <strong>For education, with perspective.</strong>
        <p>
          This is an academic learning tool, not a medical diagnostic service. A
          model classification cannot confirm or rule out cancer. Please consult
          a qualified healthcare professional for medical concerns.
        </p>
      </div>
    </aside>
  )
}
