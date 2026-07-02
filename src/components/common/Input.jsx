import { forwardRef } from'react'
import { classNames } from '../../utils/helpers'

const Input = forwardRef(function Input({
    label, error, hint, icon, iconRight, type = 'text', className = '',
    wrapperClass, required, disabled, placeholder, ...props
}, ref){
    return(
        <div className={classNames('w-full', wrapperClass)}>
            {label &&(
                <label className='label'>
                    {label}
                    {required && <span>*</span>}
                </label>
            )}
            <div className='relative'>
                {icon && (
                    <span className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400'>{icon}
                    </span>
                )}
                <input type={type}
                ref={ref}
                disabled={disabled}
                className={classNames(
                    'input',
                    icon && 'pl-10',
                    iconRight && 'pr-10',
                    error && 'input-error',
                    disabled && 'opacity-50 cursor-not-allowed bg-slate-50 dark:bg-slate-800/50',
                )}
                {...props}
                />
            </div>

            {error && (
                <p className='error-text'>
                    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}

                </p>
            )}
            {hint && !error && (
                <p className='text-slate-400 text-xs mt-1.5'>{hint}

                </p>
            )}

        </div>
    )

})

export default Input;