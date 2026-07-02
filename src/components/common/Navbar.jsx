import { FaUserPlus, FaBuilding, FaPiggyBank, FaServer, FaHandsHelping, FaBlogger } from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import { FaScroll } from "react-icons/fa6";
import { GrSecure } from "react-icons/gr";
import { header } from "framer-motion/client";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import {classNames} from '../../utils/helpers';
import {useState, useEffect}from "react";
import Logo from './Logo'
import { FiChevronDown} from 'react-icons/fi'
import Button from './Button'


const navItems = [
    {
        label: "Products",
        children: [
            {
                label: "Personal Accounts",
                href: "/products",
                icon: FaUserPlus
            },
            {
                label: "Business Accounts",
                href: "/products",
                icon: FaBuilding
            },
            {
                label: "Savings Accounts",
                href: "/products",
                icon: FaPiggyBank 
            },
        ]
    },
    {
        label: "Solutions",
        children: [
            {
                label: "Loan",
                href: "/solutions",
                icon: GiReceiveMoney
            },
            {
                label: "Payroll Solution",
                href: "/solutions",
                icon: FaScroll 
            },
            {
                label: "Merchant Services",
                href: "/solutions",
                icon: FaServer 
            },
        ]
    },
    {
        label: "Resources",
        children: [
            {
                label: "Help Center",
                href: "/resources",
                icon: FaHandsHelping 
            },
            {
                label: "Blog",
                href: "/resources",
                icon: FaBlogger
            },
            {
                label: "Security",
                href: "/resources",
                icon: GrSecure
            },
        ]
    },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
]

export default function Navbar(){
    const [scrolled, setScrolled] = useState(false);
    const [openDropdown, setopenDropdown] = useState(false)

    useEffect(() => {
       const  onScroll = ()  => setScrolled (window.scrollY > 20)
       window.addEventListener('scroll', onScroll, { passive: true })

       return () => window.removeEventListener('scroll', onScroll,)
    }, [])

    return(
        <header className={classNames(
            'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
            scrolled? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-sm border-b border-slate-100 dark:border-slate-800' :
            'bg-transparent'
        )}>
            <nav className="max--w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
                <div className="flex items-center justify-between h-6 lg:h-8">
                    <Logo/>
                    <div className="hidden lg:flex items-center gap-1">
                        {
                            navItems.map((item) =>
                            item.children ? (
                                <div key={item.label}
                                className="relative" onMouseEnter={() => setOpenDropdown(item.label)}
                                onMouseLeave={() => setOpenDropdown(null)}> 
                                    <button  className={classNames('flex items-center  gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                        scrolled? 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800' :
                                        'text-slate-700 hover:text-primary hover:bg:white/10'
                                    )}>
                                        {item.label}

                                        <FiChevronDown className= {classNames('w-3.5 h-3.5 transition-transform', openDropdown === item.label && 'rotate-180')}/>
                                    </button>

                                    <AnimatePresence initial={{opacity:0,y:8, scale:0.97}}
                                    animate={{opacity:1,y:0, scale: 1}}
                                    exit={{opacity: 0, y:8, scale:0.97}}
                                    transition={{duration:0.15}}
                                    clasName="absolute top-full left-0 mt-1 w-52 bg-white dark:bg-slate-900 rounded-2x1 overflow-hidden"
                                    >

                                          {openDropdown === item.label && (
                                            <motion.div>
                                                {item.children.map((child) => {
                                                    const Icon = child.icon
                                                    return (
                                                        <Link
                                                        key={child.label}
                                                        to={child.href}
                                                        className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-300hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
                                                        >
                                                        <Icon className="w-4 h-4 text-primary" />
                                                        {child.label}
                                                        </Link>
                                                    )
                                                })}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                </div>
                            ): (
                                <Link
                                     key={item.label}
                                to={item.href}
                                className={classNames(
                                        'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                        scrolled
                                            ? 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                                            : 'text-slate-700 hover:text-primary hover:bg-white/10'
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))
                        }
                    </div>
                    <div className="hidden lg:flex items-center gap-3">
                        <Link
                        to="/login"
                        className={classNames(
                            'text-sm font-medium transition-colors px-3 py-2 rounded-lg', scrolled ? 'text-slate-600 dark-slate-300 hover-text-primary dark:hover:text-white' : 'text-slate-700 hover:text-primary'
                        )}
                        >
                            Sign in
                        </Link>

                           <Link to="/register">
                            <Button size="sm" variant="primary" classNameshadow-glow-sm>
                                Open Account
                            </Button>
                        </Link>
 
            
                    </div>
                </div>
            </nav>
        </header>
    )
}

