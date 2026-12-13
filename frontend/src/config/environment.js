// Vite exposes VITE_* variables publicly. Never put secrets in them.
const environment = import.meta.env ?? {}

export const API_BASE_URL = environment.VITE_API_BASE_URL?.trim() || '/api'
export const DEMO_MODE = environment.VITE_DEMO_MODE === 'true'
