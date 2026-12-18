import React, { useState } from "react";
import profilepic from "../assets/profile/profpic-web.jpg";
import pic400avif from "../assets/profile/profpic-400.avif";
import pic700avif from "../assets/profile/profpic-700.avif";
import pic900avif from "../assets/profile/profpic-900.avif";
import pic400webp from "../assets/profile/profpic-400.webp";
import pic700webp from "../assets/profile/profpic-700.webp";
import pic900webp from "../assets/profile/profpic-900.webp";

// Shown 250px wide on phones and 350px on larger screens; the browser picks the
// smallest file that is sharp on the screen (AVIF, else WebP, else the JPG).
const photoSizes = "(min-width: 768px) 350px, 250px";

import resumeImage from "../assets/profile/resumeImage.png";
import { Github, Linkedin, Instagram, Youtube, X, GraduationCap, FileText } from "lucide-react";
import { OrcidIcon } from "./ScholarProfiles";
import { SOCIAL_LINKS } from "../data/site";
import {
    DiPython,
    DiNodejsSmall,
    DiMongodb,
    DiAndroid,
} from "react-icons/di";
import {
    SiScikitlearn,
    SiPandas,
    SiNumpy,
    SiFastapi,
    SiExpo,
    SiFirebase,
    SiAmazonaws,
    SiGooglecloud,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { motion } from "framer-motion";

const Hero = () => {
    const [resumeVisible, setResumeVisible] = useState(false);

    const toggleResume = () => {
        setResumeVisible(!resumeVisible);
    };

    return (
        <div className="mt-10 md:mt-32 max-w-[1200px] mx-auto relative px-6 md:px-0">
            <div className="grid md:grid-cols-2 place-items-center gap-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <motion.h1
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="text-gray-200 md:text-2xl text-2xl font-normal tracking-tight leading-relaxed mb-1 md:mb-4 mt-0 md:mt-6 md:pt-2"
                    >
                        hey, I am <br />
                        <span className="text-yellow-500 text-5xl font-bold">Navyansh Kothari</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.2 }}
                        className="text-gray-100 max-w-[300px] md:max-w-[500px] md:text-xl text-base mb-6 font-light pt-4 md:pt-6"
                    >
                        <p className="mb-2 text-gray-300">A geek with proficiency in:</p>
                        <ul className="list-disc list-inside space-y-1 text-gray-100">
                            <li>Gen AI Engineering</li>
                            <li>Machine Learning &amp; AI Research</li>
                            <li>Backend Development</li>
                            <li>Mobile App Development</li>
                            <li>Tech Content Creation</li>
                        </ul>
                    </motion.div>
                    {resumeVisible && (
                        /* Previous style (white panel), kept for reference:
                        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
                            <div className="relative bg-white p-6 rounded-lg w-[90%] md:w-[60%] lg:w-[50%]">
                                <button className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 bg-transparent border-none" ...> */
                        // Same pop-up style as Certifications and Projects
                        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4">
                            <div className="relative bg-gray-900 border border-gray-700 shadow-2xl p-6 rounded-2xl w-[90%] md:w-[60%] lg:w-[50%]">
                                <button
                                    className="absolute top-2 right-2 text-gray-400 hover:text-white bg-transparent border-none"
                                    onClick={toggleResume}
                                >
                                    <X size={30} />
                                </button>
                                <img
                                    src={resumeImage}
                                    className="w-full h-auto max-h-[80vh] object-contain"
                                    alt="Navyansh Kothari resume"
                                />
                                <div className="mt-4 text-center md:hidden">
                                    <a href={resumeImage} download className="text-blue-500 underline">Download Resume</a>
                                </div>
                            </div>
                        </div>
                    )}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.3, ease: 'easeOut' }}
                        className="flex flex-row flex-wrap items-center gap-x-6 gap-y-4 my-4 md:mb-0"
                    >
                        {/* Resume text button (hidden - replaced by the document icon in the icon row)
                        <motion.button
                            whileHover={{ scale: 1.1, boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.3)" }}
                            className="z-10 cursor-pointer font-bold text-gray-200 text-sm md:text-base md:w-auto px-3 py-2 md:p-4 border border-yellow-400 rounded-xl"
                            onClick={toggleResume}
                        >
                            Resume
                        </motion.button>
                        */}

                        <div className="flex gap-3 min-[380px]:gap-4 md:gap-6 flex-row flex-wrap items-center text-yellow-400 z-20">
                            <motion.a whileHover={{ scale: 1.4 }} href="https://github.com/navyansh1" aria-label="GitHub" target="_blank" rel="noopener noreferrer me">
                                <Github size={32} className="md:w-10 md:h-10" />
                            </motion.a>

                            <motion.a whileHover={{ scale: 1.4 }} href="https://www.linkedin.com/in/navyansh/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer me">
                                <Linkedin size={32} className="md:w-10 md:h-10" />
                            </motion.a>

                            <motion.a whileHover={{ scale: 1.4 }} href="https://www.instagram.com/navygeeks/" aria-label="Instagram" target="_blank" rel="noopener noreferrer me">
                                <Instagram size={32} className="md:w-10 md:h-10" />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.4 }} href="https://www.youtube.com/@navygeeks" aria-label="YouTube" target="_blank" rel="noopener noreferrer me">
                                <Youtube size={32} className="md:w-10 md:h-10" />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.4 }} href={SOCIAL_LINKS.googleScholar} aria-label="Google Scholar" target="_blank" rel="noopener noreferrer me">
                                <GraduationCap size={32} className="md:w-10 md:h-10" />
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.4 }} href={SOCIAL_LINKS.orcid} aria-label="ORCID" target="_blank" rel="noopener noreferrer me">
                                <OrcidIcon size={32} className="md:w-10 md:h-10" />
                            </motion.a>

                            {/* Resume button hidden on request:
                            <motion.button whileHover={{ scale: 1.4 }} type="button" aria-label="Resume" title="Resume" onClick={toggleResume} className="cursor-pointer bg-transparent border-none p-0 text-yellow-400">
                                <FileText size={32} className="md:w-10 md:h-10" />
                            </motion.button>
                            */}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Largest image on the page: shown at once (no fade-in) so it doesn't delay LCP */}
                <picture>
                    <source type="image/avif" srcSet={`${pic400avif} 400w, ${pic700avif} 700w, ${pic900avif} 900w`} sizes={photoSizes} />
                    <source type="image/webp" srcSet={`${pic400webp} 400w, ${pic700webp} 700w, ${pic900webp} 900w`} sizes={photoSizes} />
                    <img
                        src={profilepic}
                        alt="Navyansh Kothari, AI/ML Engineer"
                        width={900}
                        height={1185}
                        {...{ fetchpriority: "high" }}
                        className="w-[250px] md:w-[350px] h-auto rounded-xl"
                    />
                </picture>

            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="flex flex-col items-center py-24 md:flex-row md:text-7xl md:px-12 md:justify-center"
            >
                <h2 className="text-gray-200 mb-4 md:mr-6 md:mb-0 text-3xl md:text-4xl font-normal">My Tech Stack</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {/* Data Science & ML */}
                    <DiPython className="text-blue-400 mx-2 text-6xl md:text-7xl" />
                    <SiPandas className="text-purple-500 mx-2 text-6xl md:text-7xl" />
                    <SiNumpy className="text-blue-500 mx-2 text-6xl md:text-7xl" />
                    <SiScikitlearn className="text-orange-500 mx-2 text-6xl md:text-7xl" />

                    {/* GenAI & Backend */}
                    <SiFastapi className="text-teal-400 mx-2 text-6xl md:text-7xl" />
                    <DiNodejsSmall className="text-green-600 mx-2 text-6xl md:text-7xl" />
                    <DiMongodb className="text-green-500 mx-2 text-6xl md:text-7xl" />

                    {/* Mobile Development */}
                    <TbBrandReactNative className="text-blue-500 mx-2 text-6xl md:text-7xl" />
                    <SiExpo className="text-black bg-white rounded mx-2 text-5xl md:text-6xl p-1" />
                    <DiAndroid className="text-green-500 mx-2 text-6xl md:text-7xl" />

                    {/* Cloud & Tools */}
                    <SiAmazonaws className="text-yellow-500 mx-2 text-6xl md:text-7xl" />
                    <SiGooglecloud className="text-blue-500 mx-2 text-6xl md:text-7xl" />
                    <SiFirebase className="text-yellow-500 mx-2 text-6xl md:text-7xl" />
                    <Github className="text-gray-300 mx-2 w-14 h-14 md:w-16 md:h-16" />
                </div>
            </motion.div>

        </div>

    )
}

export default Hero;
