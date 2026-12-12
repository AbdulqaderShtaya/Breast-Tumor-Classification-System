import { DEMO_SCENARIOS } from './predictionFixtures.js'

export default function DemoControls({ value, onChange, disabled }) {
  return (
    <div className="demo-controls">
      <div>
        <strong>Preview a component state</strong>
        <p>Static fixtures only. No measurements are analyzed.</p>
      </div>
      <label htmlFor="demo-scenario">
        Demo scenario
        <select
          id="demo-scenario"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        >
          {DEMO_SCENARIOS.map((scenario) => (
            <option key={scenario.value} value={scenario.value}>
              {scenario.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
