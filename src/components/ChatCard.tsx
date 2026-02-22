"use client"

import { motion } from "framer-motion"

export function ChatCard({ delay = 0.5 }: { delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0]
            }}
            transition={{
                duration: 0.8,
                delay: delay,
                y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }
            }}
            className="absolute bg-[#C0C9F0] dark:bg-[#3B4261] px-6 py-4 rounded-[40px] shadow-xl flex items-center gap-4 min-w-[320px] max-w-sm"
        >
            <div className="w-2 h-10 bg-orange-500 rounded-full shrink-0" />
            <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=transparent"
                        alt="Avatar"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            <div className="flex-1">
                <div className="flex flex-col">
                    <h4 className="font-bold text-[#4F5B76] dark:text-white text-sm">John Doe - Portal</h4>
                    <p className="text-[11px] text-[#717A9B] dark:text-slate-300 leading-tight">
                        Hey! Could you please review a document for me?
                    </p>
                    <div className="flex gap-2 text-[10px] text-[#8C95B5] dark:text-slate-400 mt-1">
                        <span>MAT-2233</span>
                        <span>•</span>
                        <span>2 h ago</span>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
