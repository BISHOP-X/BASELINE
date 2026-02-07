import { useParams } from 'react-router-dom'

export default function StudentCoursePage() {
  const { enrollmentId } = useParams()

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="glass-panel rounded-2xl p-6 border border-white/10">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Course Detail</h1>
        <p className="mt-2 text-gray-400 text-sm font-mono">enrollmentId: {enrollmentId}</p>
        <p className="mt-6 text-gray-300">
          This page will show per-course Attendance %, CA %, risk status, trigger reasons, and alert history.
        </p>
      </div>
    </div>
  )
}
