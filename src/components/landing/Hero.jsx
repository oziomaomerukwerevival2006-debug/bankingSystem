import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, ShieldCheckIcon, BoltIcon, GlobeAltIcon } from '@heroicons/react/24/outline'
import Button from '../common/Button'

const stats = [
  { label: 'Active Users', value: '2M+' },
  { label: 'Countries', value: '35+' },
  { label: 'Transactions/day', value: '5M+' },
  { label: 'Uptime', value: '99.99%' },
]

const features = [
  { icon: BoltIcon, label: 'Instant transfers' },
  { icon: ShieldCheckIcon, label: 'Bank-grade security' },
  { icon: GlobeAltIcon, label: 'Global payments' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb w-150 h-150 bg-secondary left-1/4 top-1/4 animate-float-1" />
        <div className="orb w-100 h-100 bg-accent right-1/4 bottom-1/4 animate-float-2" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size[64px_64px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Banking Reimagined for Africa & Beyond
            </motion.div>

            <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] tracking-tight mb-6">
              Your Money,{' '}
              <span className="relative">
                <span className="gradient-text">Smarter</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M0 6 Q100 0 200 6" stroke="#00C853" strokeWidth="2" fill="none" />
                </svg>
              </span>
              {' '}& Faster
            </motion.h1>

            <motion.p variants={item} className="text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
              Open a verified account in minutes. Send money globally, apply for instant loans, manage your cards, and track your spending — all in one place.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-slate-300">
                  <Icon className="w-4 h-4 text-accent" />
                  {label}
                </div>
              ))}
            </motion.div>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button size="lg" variant="success" className="shadow-glow-accent font-semibold">
                  Open Free Account
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                  Explore Products
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right - UI Card Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring', damping: 20 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bank-card p-7 shadow-elevated">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">Total Balance</p>
                    <p className="text-4xl font-display font-bold text-white">₦4,285,000</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <span className="text-2xl">💳</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/50 text-xs mb-0.5">Account No.</p>
                    <p className="text-white font-mono text-sm tracking-widest">•••• •••• 4281</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/50 text-xs mb-0.5">Valid Thru</p>
                    <p className="text-white text-sm">12/27</p>
                  </div>
                </div>
              </div>

              {/* Floating quick stats */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -right-5 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-elevated"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-lg">↑</div>
                  <div>
                    <p className="text-xs text-slate-500">Income</p>
                    <p className="font-bold text-slate-800 dark:text-white text-sm">+₦125,400</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-5 -left-5 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-elevated"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-lg">🚀</div>
                  <div>
                    <p className="text-xs text-slate-500">Instant Transfer</p>
                    <p className="font-bold text-slate-800 dark:text-white text-sm">₦50,000 sent</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20 pt-12 border-t border-white/10"
        >
          {stats.map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-display font-bold text-white mb-1">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}