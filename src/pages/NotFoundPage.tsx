import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="max-w-[1280px] mx-auto px-6 py-12">
      <div className="glass-panel rounded-2xl p-8">
        <h1 className="text-3xl font-bold tracking-tight">404</h1>
        <p className="text-gray-300 mt-2">Page not found.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 font-bold"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Landing
        </Link>
      </div>
    </section>
  )
}
