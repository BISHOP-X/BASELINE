import { useParams } from 'react-router-dom'

export default function StaffCasePage() {
  const { caseId } = useParams()

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="glass-panel rounded-2xl p-6 border border-white/10">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Case View</h1>
        <p className="mt-2 text-gray-400 text-sm font-mono">caseId: {caseId}</p>
        <p className="mt-6 text-gray-300">
          Staff-only intervention view: risk factors, trigger reasons, alerts timeline, and “nudge / warning” actions.
        </p>
        <p className="mt-3 text-gray-400 text-sm">
          The stitched “Critical Risk State” design is mapped to <span className="font-mono">/staff/cases/critical-demo</span>.
        </p>
      </div>
    </div>
  )
}
