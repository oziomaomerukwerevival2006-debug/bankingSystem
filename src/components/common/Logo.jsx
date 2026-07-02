import { Link } from 'react-router-dom'
import { classNames } from '../../utils/helpers'

export default function Logo({ size = 'md', variant = 'default', linkTo = '/', className = '' }) {
    const sizes = {
        sm: { icon: 'w-7 h-7 text-xs', text: 'text-base' },
        md: { icon: 'w-9 h-9 text-sm', text: 'text-xl' },
        lg: { icon: 'w-12 h-12 text-base', text: 'text-2xl' },
    }

    const s = sizes[size]
    const isLight = variant === 'light'

    return (
        <Link to={linkTo} className={classNames('flex items-center gap-2.5 shrink-0', className)}>
            <div className={classNames(
                'rounded-xl flex items-center justify-center font-bold font-display shrink-0',
                s.icon,
                isLight ? 'bg-white/20 text-white' : 'bg-linear-to-br from-secondary to-primary text-white'
            )}>
                K
            </div>
            <span className={classNames(
                'font-display font-bold tracking-tight',
                s.text,
                isLight ? 'text-white' : 'text-primary dark:text-white'
            )}>
                Kist<span className={isLight ? 'text-accent' : 'text-secondary'}>Monie</span>
            </span>
        </Link>
    )
}