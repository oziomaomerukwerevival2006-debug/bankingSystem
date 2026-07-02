import { motion } from 'framer-motion'

export default function Loader({ fullScreen = false, size = 'md', text = '' }) {
    const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' }

    const spinner = (
        <div className="flex flex-col items-center gap-3">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className={`${sizes[size]} border-4 border-slate-200 dark:border-slate-700 border-t-secondary rounded-full`}
            />
            {text && <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>}
        </div>
    )

    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
                {spinner}
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center py-12">
            {spinner}
        </div>
    )
}

export function PageLoader() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                        className="w-14 h-14 border-4 border-slate-200 dark:border-slate-700 border-t-secondary rounded-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-secondary opacity-60" />
                    </div>
                </div>
                <div className="text-center">
                    <p className="font-display font-semibold text-primary dark:text-white text-lg">KhristMonie</p>
                    <p className="text-sm text-slate-400 mt-0.5">Loading your experience…</p>
                </div>
            </div>
        </div>
    )
}