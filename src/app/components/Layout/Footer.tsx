'use client'
import { FaInstagram, FaTwitter, FaTelegramPlane  } from "react-icons/fa";

import localFont from "next/font/local";
const blanlgothic = localFont({ src: "../../bankgothic-regular.ttf" });

export default function Footer() {
    return (
        <footer className="text-center bg-[url(/BG-04.png)] bg-cover bg-center">
            <div className="flex flex-col items-center justify-center max-lg:py-44 h-[50rem] lg:h-screen relative">
                <div className="bottom-28 absolute ">
                    <div className="flex flex-col justify-center items-center">
                        <a href="/">
                            <img src="/ChronoStrike.svg" alt="ChronoStrike Logo" className="w-[270px] lg:w-[394px]" />
                        </a>
                        <p className={`text-[30px] lg:text-[42px] tracking-widest ${blanlgothic.className}`}>SUPERCHAGED</p>
                        <p className={`text-[15px] lg:text-[19px] tracking-widest ${blanlgothic.className}`}><span className="text-[#FFE500]">REDEFINING THE</span> FUTURE <span className="text-[#FFE500]">OF GAMING</span> </p>
                    </div>
                </div>
            </div>
            
        </footer>
    )
}