import { useParams } from 'react-router-dom'

export default function StaffGradeEntryPage() {
  const { courseId } = useParams()

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="glass-panel rounded-2xl p-6 border border-white/10">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Grade / CA Entry</h1>
        <p className="mt-2 text-gray-400 text-sm font-mono">courseId: {courseId}</p>
        <p className="mt-6 text-gray-300">
          Input assignments, tests, and projects (earned + max). Saving a record triggers the deterministic risk engine.
        </p>
      </div>
    </div>
  )
}
