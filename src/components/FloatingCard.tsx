"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

interface FloatingCardProps {
    icon: LucideIcon
    title: string
    bgColor: string
    textColor: string
    iconColor?: string
    rotation: number
    delay?: number
    className?: string
}

export function FloatingCard({
    icon: Icon,
    title,
    bgColor,
    textColor,
    iconColor = "text-white",
    rotation,
    delay = 0,
    className = "",
}: FloatingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: rotation - 5, y: 20 }}
            animate={{
                opacity: 1,
                scale: 1,
                rotate: rotation,
                y: [0, -10, 0]
            }}
            transition={{
                duration: 0.8,
                delay: delay,
                y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }
            }}
            whileHover={{ scale: 1.05, rotate: rotation + 2 }}
            className={`absolute flex items-center gap-6 px-12 py-6 rounded-full shadow-2xl border border-white/10 ${bgColor} ${textColor} ${className}`}
        >
            <div className={`${iconColor} flex items-center justify-center shrink-0`}>
                <Icon size={32} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-3xl tracking-tight">{title}</span>
        </motion.div>
    )
}
