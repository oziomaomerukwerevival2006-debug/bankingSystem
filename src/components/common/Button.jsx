import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

const variants = {
    primary: 'bg-secondary text-white hover:bg-blue-700 focus:ring-secondary shadow-sm',
    secondary: 'bg-primary text-white hover:bg-primary-700 focus:ring-primary shadow-sm',
    outline: 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800',
    ghost: 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800',
    danger: 'bg-danger text-white hover:bg-red-600 focus:ring-red-500 shadow-sm',
    success: 'bg-accent text-white hover:bg-green-600 focus:ring-green-500 shadow-sm',
    warning: 'bg-warning text-white hover:bg-amber-600 focus:ring-amber-500 shadow-sm',
    white: 'bg-white text-primary hover:bg-slate-50 shadow-sm',
    'outline-primary': 'border border-secondary text-secondary hover:bg-blue-50 dark:hover:bg-blue-900/20 focus:ring-secondary',
}

const sizes = {
    xs: 'px-2.5 py-1.5 text-xs',
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
    icon: 'p-2',
    'icon-sm': 'p-1.5',
    'icon-lg': 'p-3',
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    fullWidth = false,
    rounded = 'xl',
    icon,
    iconPosition = 'left',
    className = '',
    onClick,
    type = 'button',
    ...props
}) {
    const isDisabled = disabled || loading

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={isDisabled}
            whileTap={!isDisabled ? { scale: 0.97 } : {}}
            whileHover={!isDisabled ? { scale: 1.01 } : {}}
            className={classNames(
                'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900',
                variants[variant],
                sizes[size],
                `rounded-${rounded}`,
                fullWidth && 'w-full',
                isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
                className
            )}
            {...props}
        >
            {loading ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
            ) : icon && iconPosition === 'left' ? (
                <span className="shrink-0">{icon}</span>
            ) : null}
            {children}
            {!loading && icon && iconPosition === 'right' && (
                <span className="shrink-0">{icon}</span>
            )}
        </motion.button>
    )
}
