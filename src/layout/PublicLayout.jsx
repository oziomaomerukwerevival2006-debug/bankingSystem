import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"
import Navbar from "../components/common/Navbar"

export default function PublicLayout(){
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <motion.main
                initial={{opacity: 0 }}
                animate={{opacity: 1 }}
                transition={{duration: 0.3 }}
                className="flex-1"
            >
                <Outlet />
            </motion.main>
        </div>
    )
}