import { Link, useParams } from 'react-router-dom'

export default function StaffCourseDetailPage() {
  const { courseId } = useParams()

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="glass-panel rounded-2xl p-6 border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Course</h1>
            <p className="mt-2 text-gray-400 text-sm font-mono">courseId: {courseId}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-mono"
              to={`/staff/courses/${courseId}/attendance`}
            >
              Enter Attendance
            </Link>
            <Link
              className="px-4 py-2 rounded-lg bg-primary/80 hover:bg-primary border border-primary/40 text-sm font-mono"
              to={`/staff/courses/${courseId}/grades`}
            >
              Enter Grades
            </Link>
          </div>
        </div>

        <p className="mt-6 text-gray-300">
          This page will show enrolled students, risk filters, and quick actions.
        </p>
      </div>
    </div>
  )
}
