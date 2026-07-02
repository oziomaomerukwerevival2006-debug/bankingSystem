import { useState } from 'react'
import Logo from '../../components/common/Logo'
import { motion } from 'framer-motion'
import { Link, Navigate } from 'react-router-dom'
import Input from '../../components/common/Input'
import { EnvelopeIcon, LockClosedIcon, EyeSlashIcon, EyeIcon } from '@heroicons/react/24/outline'
import Button from '../../components/common/Button'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from 'react-hook-form'

const schema = z.object({
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, 'Password must be at least 6 characters')
})


export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const { login, loading, isAuthenticated, role } = useAuth()

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    })

    if (isAuthenticated) {
        const redirects = {
            admin: '/admin',
            bank_admin: '/bank_admin',
            customer: '/dashboard',
            staff: '/staff',
            customer_service: '/customer_service',
        }
        return <Navigate to={redirects[role] || '/dashboard'} replace />
    }

    const onSumbit = async (data) => {
        await login(data)
    }

    return (
        <div className='min-h-screen bg-slate-50 dark:bg-slate-950 flex'>
            <div className='hidden lg:flex lg:flex-1 bg-primary relative overflow-hidden items-center justify-center'>
                <div className='absolute inset-0'>
                    <div className='orb w-96 h-96 bg-secondary top-1/4 left-1/4 animate-float-1' />
                    <div className='orb w-64 h-64 bg-accent bottom-1/4 right-1/4 animate-float-2' />
                </div>
                <div className='relative z-10 text-center px-12'>
                    <Logo />
                    <h2 className='text-4xl font-display font-bold text-white mb-4'>Welcome back</h2>
                    <p className='text-slate-200 max-w-sm max-auto'>
                        Your money, your roles. Sign in to manage accounts, track spending, and send money globally
                    </p>
                    <div className='mt-10 grid grid-cols-2 gap-4 max-w-xs mx-auto'>
                        {[
                            { value: '#2.5T+', label: 'Processed' },
                            { value: '2M+', label: 'Customers' },
                            { value: '35+', label: 'Countries' },
                            { value: '99.99%', label: 'Uptime' },
                        ].map((s => (
                            <div key={s.label} className='bg-white/5 rounded-2xl p-3 text-center'>
                                <p className='text-xl font-bold text-white'>{s.value}</p>
                                <p className='text-xs text-slate-200'>{s.label}</p>
                            </div>
                        )))}
                    </div>
                </div>
            </div>

            <div className='flex-1 flex flex-col items-center justify-center p-6 sm:p-12'>
                <div className='w-full max-w-md'>
                    <div className='mb-8'>
                        <Logo size='md' />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className='mb-8'>
                                <h1 className='text-2xl font-display font-bold text-slate-300'>Sign in your account</h1>
                                <p className='text-slate-200 mt-1 text-sm'>
                                    Don't have an account?{' '}
                                    <Link to="/register" className='text-secondary font-medium hover:underline'>Create one free</Link>
                                </p>
                            </div>

                            <form onSubmit={handleSubmit(onSumbit)} className="space-y-5">
                                <Input type="email"
                                    label="Email address"
                                    placeholder='you@example.com'
                                    required
                                    icon={<EnvelopeIcon className="w-4 h-4" />}
                                    error={errors.email?.message}
                                    {...register('email')}
                                />
                                <div>
                                    <Input
                                        label="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="**"
                                        required
                                        icon={<LockClosedIcon className='w-4 h-4' />}
                                        iconRight={
                                            <button type='button' onClick={() => setShowPassword(!showPassword)}
                                                className='hover:text-slate-900 dark:hover:text-slate-300 translate-colors'>
                                                {showPassword ? <EyeSlashIcon className='w-4 h-4' /> : <EyeIcon className="w-4 h-4" />}
                                            </button>
                                        }
                                        error={errors.password?.message}
                                        {...register('password')}
                                    />
                                    <div className='mt-1.5 text-right'>
                                        <Link to="/forgot-password"
                                            className='text-xs text-secondary hover:underline'>Forgot Password?</Link>
                                    </div>
                                </div>

                                <Button type="submit"
                                    fullWidth
                                    size="lg"
                                    className="mt-2"
                                >
                                    Sign in


                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}