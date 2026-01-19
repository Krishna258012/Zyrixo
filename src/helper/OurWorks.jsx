import ScrollFloat from "@/components/ScrollFloat";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import Link from "next/link";

export default function OurWorks() {

    const projects = [
        {
            name: "Zynmeet - Smart Appointment Management System",
            description:
                "An all-in-one business meeting platform designed to manage scheduling, team availability, client interactions, and automated workflows through a unified dashboard.",
            category: "SaaS Platform",
            image: 'https://ik.imagekit.io/9kvz9l4o8/zyrixo/works-image/zynmeet-home-page.png',
            url: "https://zynmeet.com"
        },
        {
            "name": "Job Scheduler - Streamline Your Workflows",
            "description": "A modern, full-stack job management and automation platform built with Next.js and Express.js. Create, manage, monitor, and execute background jobs through a beautiful, responsive dashboard with time data",
            "category": "UI Design",
            "image": 'https://ik.imagekit.io/9kvz9l4o8/zyrixo/works-image/job-scheduler.png',
            // "image": JobScheduler,
            "url": "https://job-scheduler-theta.vercel.app"
        },
        {
            name: "Campaign Monitoring Dashboard (UI)",
            description: "A modern, responsive campaign management dashboard built with Next.js and React. This application provides a comprehensive platform for managing marketing campaigns, tracking insights.",
            category: "UI Design",
            image: 'https://ik.imagekit.io/9kvz9l4o8/zyrixo/works-image/camping-monitor-page.png',
            url: "https://campaign-monitoring-drab.vercel.app"
        },
        {
            name: "Blog Platform - Modern Content & Community Hub",
            description: "A modern blogging platform designed for seamless content creation and community engagement. It features a rich text editor, user authentication, blog management, social interactions, advanced search...",
            category: "Saas Platform",
            image: 'https://ik.imagekit.io/9kvz9l4o8/zyrixo/works-image/blog.png',
            url: "https://blog-website-orcin-three-25.vercel.app"
        }
    ]

    const worksRefs = useRef([]);

    useEffect(() => {
        worksRefs.current.forEach((el, index) => {
            gsap.fromTo(
                el,
                {
                    y: 200,
                    x: index % 2 === 0 ? -200 : 200,
                    scale: 0.8,
                    opacity: 0.5
                },
                {
                    y: 0,
                    x: 0,
                    scale: 1,
                    duration: 1,
                    ease: "power3.out",
                    opacity: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: "center bottom+=60%",
                        end: "bottom bottom-=40%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });

        return () => {
            worksRefs.current.forEach((el) => {
                gsap.killTweensOf(el);
            });
            ScrollTrigger.getAll().forEach(trigger => trigger.kill()); // Clean up triggers
        };
    }, []);



    return (
        <div className="w-full mb-20 border-t border-t-[#d6d6d6]">
            <ScrollFloat
                animationDuration={1}
                ease='back.inOut(2)'
                scrollStart='center bottom+=50%'
                scrollEnd='bottom bottom-=40%'
                stagger={0.03}
                containerClassName="text-center"
                textClassName="text-center font-montserrat mt-10 font-bold uppercase text-[var(--primary-text-color)]">
                Our Works
            </ScrollFloat>

            <div className="w-full grid grid-cols-2 max-sm:grid-cols-1 max-sm:px-3 gap-10 px-10 py-2 mt-10">
                {
                    projects.map((project, index) => (
                        <div key={index} className="rounded-lg" ref={(el) => worksRefs.current[index] = el}>
                            <div className="relative overflow-hidden rounded-md">
                                <Image
                                    src={project.image}
                                    width={300}
                                    height={300}
                                    unoptimized
                                    className="w-full h-auto"
                                    alt="project"
                                />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 
                  bg-gradient-to-t from-black/70 to-transparent" />
                            </div>

                            <div className="w-full py-5 px-3">
                                <h1 className="font-bold text-xl text-gray-900 mt-3">{project.name}</h1>
                                <p className="text-gray-600 text-sm my-3 tracking-wide font-semibold">{project.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-white bg-gradient-to-b from-[#438b67] via-[#097c74] to-[#026d66] font-semibold tracking-wide px-3 py-1 rounded-full text-sm">{project.category}</span>
                                    <Link href={project.url || '#'} target="_blank" className="text-sm rounded-full font-semibold border border-[#097c74] text-[#097c74] py-1 px-5">View</Link>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}