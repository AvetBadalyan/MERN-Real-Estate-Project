import { Link } from 'react-router-dom'

export default function NotFound() {
	return (
		<div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 text-center">
			<p
				className="text-8xl font-bold text-slate-200 dark:text-slate-700"
				aria-hidden="true"
			>
				404
			</p>
			<div className="space-y-2">
				<h1 className="text-3xl font-semibold text-slate-800 dark:text-white">
					Page not found
				</h1>
				<p className="text-slate-600 dark:text-slate-400">
					The page you&apos;re looking for doesn&apos;t exist or was moved.
				</p>
			</div>
			<Link
				to="/"
				className="inline-flex min-h-[2.75rem] items-center rounded-lg bg-slate-700 px-6 py-2.5 font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500"
			>
				Back to home
			</Link>
		</div>
	)
}
