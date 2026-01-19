"use client";
import { Element } from "react-scroll";
import { FaWhatsapp } from "react-icons/fa";
import Header from "@/components/Header";
import Hero from "../helper/Hero";
import Footer from "@/helper/Footer";
import Services from "@/helper/Services";
import About from "@/helper/About";
import OurWorks from "@/helper/OurWorks";

export default function Home() {

    return (
        <div className="w-full max-w-[1500px] mx-auto overflow-x-hidden">
            <Header />
            <a aria-label="Whatsapp" target="_blank"
                rel="noopener noreferrer" href={process.env.NEXT_PUBLIC_WHATSAPP} className="whatsapp__button">
                <span><FaWhatsapp /></span>
            </a>
            <Element name="home" id="home">
                <Hero />
            </Element>
            <Element name="services" id="services">
                <Services />
            </Element>
            <Element name="our-works" id="our-works">
                <OurWorks />
            </Element>
            <Element name="about" id="about">
                <About />
            </Element>
            <Footer />
        </div>
    );
}
