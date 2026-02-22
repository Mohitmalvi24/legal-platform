"use client"

import { motion } from "framer-motion"
import { FloatingCard } from "./FloatingCard"
import { ChatCard } from "./ChatCard"
import { BillingIcon, MattersIcon, TasksIcon, DocumentsIcon } from "./Icons"

export default function Hero() {
    return (
        <div className="relative min-h-screen w-full flex flex-col lg:flex-row items-center justify-between px-8 md:px-24 py-20 overflow-hidden bg-[#F1F4FF] dark:bg-[#050816] transition-colors duration-500">

            {/* Static Background Capsules - Light & Dark variants */}
            <div className="absolute top-[10%] left-[2%] w-[350px] h-[100px] bg-[#E1E8FF] dark:bg-[#1E293B]/40 rounded-full blur-[2px] opacity-60" />
            <div className="absolute top-[45%] left-[-5%] w-[300px] h-[80px] bg-[#E1E8FF] dark:bg-[#1E293B]/30 rounded-full blur-[2px] opacity-40" />
            <div className="absolute top-[15%] right-[-10%] w-[450px] h-[120px] bg-[#E1E8FF] dark:bg-[#1E293B]/40 rounded-full blur-[2px] opacity-60" />
            <div className="absolute top-[40%] right-[0%] w-[400px] h-[110px] bg-[#E1E8FF] dark:bg-[#1E293B]/50 rounded-full blur-[2px] opacity-80" />
            <div className="absolute bottom-[10%] left-[8%] w-[400px] h-[90px] bg-[#E1E8FF] dark:bg-[#1E293B]/30 rounded-full blur-[2px] opacity-50" />

            {/* Left Content */}
            <div className="w-full lg:w-[45%] z-10 space-y-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-0"
                >
                    <h1 className="text-[54px] md:text-[54px] font-normal text-[#7A83A8] dark:text-[#94A3B8] leading-[1.1] tracking-tight">
                        A single platform to
                    </h1>
                    <h1 className="text-[54px] md:text-[54px] font-extrabold text-[#4F5B76] dark:text-white leading-[1.1] tracking-tight whitespace-nowrap">
                        manage every part of <br />
                        your legal work
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-xl text-[#3B72FF] dark:text-[#3B82F6] max-w-lg leading-relaxed font-medium"
                >
                    Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.
                </motion.p>
            </div>

            {/* Right Content - Visual Elements */}
            <div className="w-full lg:w-[55%] h-[600px] relative mt-20 lg:mt-0">

                {/* Billing Pill */}
                <FloatingCard
                    icon={BillingIcon}
                    title="Billing"
                    bgColor="bg-[#2D5BFF]"
                    textColor="text-white"
                    rotation={-12}
                    className="top-[10%] right-[5%] z-20"
                    delay={0.2}
                />

                {/* Matters Pill */}
                <FloatingCard
                    icon={MattersIcon}
                    title="Matters"
                    bgColor="bg-[#E67E22]"
                    textColor="text-white"
                    rotation={-12}
                    className="top-[45%] left-[0%] z-20"
                    delay={0.4}
                />

                {/* Chat Card */}
                <motion.div
                    initial={{ opacity: 0, rotate: -10, scale: 0.9 }}
                    animate={{ opacity: 1, rotate: -10, scale: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="absolute top-[48%] right-[8%] z-30"
                >
                    <ChatCard delay={0.6} />
                </motion.div>

                {/* Tasks Pill */}
                <FloatingCard
                    icon={TasksIcon}
                    title="Tasks"
                    bgColor="bg-[#242132]"
                    textColor="text-[#E67E22]"
                    iconColor="text-[#E67E22]"
                    rotation={-10}
                    className="bottom-[12%] left-[22%] z-20"
                    delay={0.8}
                />

                {/* Documents Pill */}
                <FloatingCard
                    icon={DocumentsIcon}
                    title="Documents"
                    bgColor="bg-[#242132]"
                    textColor="text-[#E67E22]"
                    iconColor="text-[#E67E22]"
                    rotation={-10}
                    className="bottom-[8%] right-[0%] z-20"
                    delay={1.0}
                />
            </div>
        </div>
    )
}
