import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { BookOpen, Users, Target } from "lucide-react";
import AiImage from "../assets/ai-image.png";

function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br py-16 px-10 ">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center rounded-full px-3 py-1 my-4"
                >

                    <BookOpen size={16} className="mr-2 text-blue-700" />
                    <span className="text-sm font-medium text-blue-700">About Section</span>

                </motion.div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 my-3">
                    About <span className="text-blue-600">Global Sentiment Analyzer</span>
                </h1>

                <p className="text-lg text-blue-800 w-[80%] mx-auto">
                    Our multilingual engine uses advanced Python NLP to analyze feedback in any language—identifying emotions, urgency, and requests, then turning them into clear insights for product teams.
                </p>
            </div>



            {/* Content */}
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col xl:flex-row items-center gap-12 mb-24">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="w-full xl:w-1/2"
                    >
                        <div className="relative">
                            {/*<div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-blue-500 rounded-2xl opacity-20 blur-lg"></div>*/}

                            <div className="relative overflow-hidden rounded-xl shadow-xl">
                                <img
                                    src={AiImage}
                                    alt="Multilingual Feedback Analyzer visualization"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full xl:w-1/2"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                            Demonstrating Full-Stack & NLP Expertise
                        </h2>

                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            The Multilingual Feedback Analyzer highlights my skills in modern web development, natural language processing, and scalable cloud deployment. It processes user feedback across languages, uncovering sentiment trends and actionable insights without language barriers.
                        </p>

                        <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                            The system features a <span className="font-bold">React.js</span> frontend on <span className="font-bold">Netlify</span> and microservice backends built with <span className="font-bold">Spring Boot</span> and <span className="font-bold">FastAPI</span>, containerized with <span className="font-bold">Docker</span> and deployed on <span className="font-bold">Railway</span>. Data is managed with <span className="font-bold">MySQL</span> and optimized using <span className="font-bold">Redis</span> caching.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { icon: <Users className="text-blue-700" />, title: "Full-Stack", desc: "React.js frontend with Spring Boot & FastAPI backends" },
                                { icon: <Target className="text-blue-700" />, title: "Multilingual", desc: "Language-agnostic sentiment analysis capabilities" },
                                { icon: <BookOpen className="text-blue-700" />, title: "Data-Driven", desc: "MySQL database with comprehensive analytics" }
                            ].map((feature, index) => (
                                <div key={index} className="bg-white bg-opacity-70 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                                        {feature.icon}
                                    </div>
                                    <h3 className="font-medium text-gray-800 mb-1">{feature.title}</h3>
                                    <p className="text-gray-500 text-sm">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default About;