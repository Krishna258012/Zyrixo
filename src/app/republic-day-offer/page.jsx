
"use client";
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FaMobileScreenButton } from 'react-icons/fa6';
import { IoIosColorPalette } from "react-icons/io";
import { IoSearch } from 'react-icons/io5';
import { CgPerformance } from "react-icons/cg";
import { GrSecure } from "react-icons/gr";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RepublicDayOffer() {

    const features = [
        {
            title: "Modern UI/UX",
            description: "Beautiful, intuitive designs that engage users",
            icon: IoIosColorPalette,
            color: "text-blue-500",
        },
        {
            title: "Mobile Responsive",
            description: "Perfect display on all devices and screen sizes",
            icon: FaMobileScreenButton,
            color: "text-purple-500",
        },
        {
            title: "SEO Friendly",
            description: "Optimized for search engines and better rankings",
            icon: IoSearch,
            color: "text-green-500",
        },
        {
            title: "Fast Performance",
            description: "Lightning-fast loading times for better experience",
            icon: CgPerformance,
            color: "text-yellow-500",
        },
        {
            title: "Secure Website",
            description: "Enterprise-grade security for your business",
            icon: GrSecure,
            color: "text-red-500",
        }
    ];

    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push(process.env.NEXT_PUBLIC_WHATSAPP);
        }, 5000);

        return () => clearTimeout(timer);
    }, [router])

    return (
        <div className="w-full min-h-screen" style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecef 100%)'
        }}>
            <a aria-label="Whatsapp" target="_blank"
                rel="noopener noreferrer" href={process.env.NEXT_PUBLIC_WHATSAPP} className="whatsapp__button">
                <span><FaWhatsapp /></span>
            </a>
            <div className="px-5 py-20 w-full flex items-center hero justify-center flex-col">
                <span className="my-8 text-center text-white px-5 tracking-wide py-2 rounded-full text-sm font-bold bg-linear-to-br from-rose-500 to-orange-500 font-montserrat uppercase">
                    Republic Day Special
                </span>
                <h1 className="text-center font-montserrat uppercase font-extrabold text-white text-5xl max-sm:text-4xl">Republic Day Special Offer</h1>
                <h2 className="text-center font-semibold text-white text-xl mt-5 mb-5 tracking-wide">Limited Slots Only - Offer Valid for a Short Time</h2>
            </div>

            <div className="w-full p-3 flex items-center justify-center flex-col">
                <div className='w-full max-w-4xl my-10 p-8 max-sm:p-4 bg-white border border-[#f3f3f3] rounded-lg relative overflow-hidden'>
                    <div className="absolute top-0 right-0 bg-gradient-to-br from-red-500 to-orange-500 text-white px-6 py-2 rounded-bl-2xl shadow-md max-sm:px-3">
                        <span className="font-bold text-lg max-sm:text-sm">75% OFF</span>
                    </div>
                    <h1 className="text-center font-bold text-gray-800 text-2xl mb-6 mt-5 max-sm:mt-8">Website Development (With Latest Technology)</h1>
                    <div className="flex flex-col items-center justify-center space-y-4 mt-8">
                        <div className="flex items-center space-x-3 font-inter">
                            <span className="text-gray-500 text-xl line-through font-mon font-semibold">₹29,999</span>
                            <span className="text-red-500 font-semibold text-sm bg-red-50 px-3 py-1 rounded-full">Save ₹22,500</span>
                        </div>

                        <div className="flex items-baseline space-x-2">
                            <span className="text-gray-600 text-sm font-semibold font-inter">Now Only</span>
                            <span className="text-5xl  font-inter font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                                ₹7,499
                            </span>
                        </div>

                        <Link
                            target="_blank"
                            href={process.env.NEXT_PUBLIC_WHATSAPP}
                            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold my-5 py-2 px-6 rounded-lg transition-colors duration-300 w-fit"
                        >
                            <FaWhatsapp className="size-7" />
                            <span>Claim This Offer Now</span>
                        </Link>

                        {/* <div className="flex items-center space-x-6 mt-4 text-sm text-gray-600">
                            <span className="flex items-center font-semibold">
                                <FaRegCheckCircle className='text-green-500 size-4 mx-2' />
                                Limited Time Offer
                            </span>
                            <span className="flex items-center font-semibold">
                                <FaRegCheckCircle className='text-green-500 size-4 mx-2' />
                                Best Price Guaranteed
                            </span>
                        </div> */}
                    </div>
                </div>

                {/* 1. Added px-4 to prevent content touching screen edges and overflow-x-hidden on the wrapper */}
                <div className="w-full mx-auto py-12 px-4 max-sm:px-0 overflow-x-hidden">
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="relative p-5 rounded-lg bg-white border border-slate-100 transition-all duration-300 overflow-hidden">
                                <div className={`absolute top-0 right-0 -mr-4 -mt-4 h-24 w-24 rounded-full opacity-5 blur-2xl ${feature.color}`}></div>

                                <div className="relative">
                                    <div className={`inline-flex items-center justify-center`}>
                                        <feature.icon className={`${feature.color} size-8`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mt-3 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-600 font-medium mt-2 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-6 text-center">
                    <div className="flex flex-wrap justify-center gap-5 opacity-50 grayscale">
                        <span className="text-xl font-bold italic">TRUSTED BY STARTUPS</span>
                        <span className="text-xl font-bold italic">MADE IN INDIA</span>
                        <span className="text-xl font-bold italic">QUALITY DRIVEN</span>
                    </div>
                    <p className="text-gray-500 text-sm my-5">© 2026 Zyrixo. All Rights Reserved. Happy Republic Day!</p>
                </div>
            </footer>
        </div>
    )
}