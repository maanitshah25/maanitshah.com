"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Myself from "../public/myself1-img.jpeg";

const ROLES = [
    "Full-stack Developer",
    "AI/ML Engineer",
    "UI/UX Designer",
    "Mobile & Web Developer",
    "Creative Problem Solver",
    "Leader",
];

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }, 2400);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="flex min-h-screen items-center pb-16 pt-32">
            <div className="mx-auto w-full max-w-6xl flex flex-col md:flex-row items-center gap-12 md:gap-20">
                {/* Photo */}
                <div className="relative shrink-0 mx-auto md:mx-0">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-500 via-orange-300 to-transparent blur-2xl opacity-40 dark:opacity-30 scale-110" />
                    <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-[3px] bg-gradient-to-tr from-orange-500 to-orange-200 dark:to-orange-900">
                        <div className="w-full h-full rounded-full overflow-hidden bg-bg">
                            <Image
                                src={Myself}
                                alt="Maanit Himanshu Shah"
                                className="w-full h-100 object-cover rounded-full hover:scale-105 transition-all duration-300"
                                priority
                            />
                        </div>
                    </div>
                </div>

                {/* Text */}
                <div className="text-center md:text-left flex-1">
                    <p className="mb-2 text-sm font-medium uppercase tracking-widest text-muted">
                        Hey, I&apos;m
                    </p>
                    <h1 className="font-display text-4xl font-medium tracking-tight text-text md:text-6xl">
                        Maanit Himanshu Shah
                    </h1>

                    <div className="h-8 md:h-9 mt-3 overflow-hidden">
                        <p
                            key={roleIndex}
                            className="animate-fade-slide text-lg font-medium text-accent md:text-xl"
                        >
                            {ROLES[roleIndex]}
                        </p>
                    </div>

                    <p className="mt-6 border-l-2 border-line pl-4 font-display text-2xl italic text-text md:text-3xl">
                        &ldquo;Compiling ideas into impact.&rdquo;
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
