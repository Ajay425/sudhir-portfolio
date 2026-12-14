import { TypingAnimation } from "../ui/typing-animation";
import pfp from "../../assets/profile.jpg";
import { Skills } from "./Skills";
import googleFlowIcon from "../../assets/tools/google-flow.png";
import higgsfieldIcon from "../../assets/tools/higgsfield.png";
import invideoIcon from "../../assets/tools/invideo.png";
import seedanceIcon from "../../assets/tools/seedance.png";

const tools = [
    { name: "Google Flow", icon: googleFlowIcon },
    { name: "Higgsfield", icon: higgsfieldIcon },
    { name: "invideo", icon: invideoIcon },
    { name: "Seedance 2.5", icon: seedanceIcon },
];

export const About = () =>  {
    return ( 
        <div id="about" className="w-full min-h-screen flex flex-col items-center justify-start pt-20 md:pt-24 gap-4 px-6 md:px-0 pb-12 md:pb-0" style={{fontFamily: "'Inter', sans-serif"}}>
                <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#c49260]/70 font-light text-center">Welcome to my AI Cineverse</p>
                <Skills className="mt-4 md:mt-6" />
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 px-0 md:px-16 mt-6 md:mt-auto mb-0 md:mb-auto w-full max-w-4xl">
                    <img src={pfp} alt="Sudhir" className="w-40 h-40 md:w-80 md:h-80 rounded-full object-cover object-[center_15%] flex-shrink-0 opacity-90"
                        style={{
                            // Solid in the middle, fading to transparent at the edge so it blends into the background
                            maskImage: "radial-gradient(circle at 58% 45%, #000 40%, transparent 68%)",
                            WebkitMaskImage: "radial-gradient(circle at 58% 45%, #000 40%, transparent 68%)",
                        }}
                    />
                    <div className="flex flex-col gap-4 max-w-lg text-center md:text-left rounded-2xl bg-black/50 backdrop-blur-md p-6 md:p-8">
                        <TypingAnimation
                            className="text-xl md:text-2xl text-[#c49260] font-medium"
                            duration={80}
                        >
                            Hey I'm Sudhir, an AI Film Maker based in Bengaluru
                        </TypingAnimation>
                        <p className="text-sm md:text-base text-[#e8c9a0]/85 leading-relaxed">
                            I make short series with AI. A lot of my work starts with stories I grew up with, like Mahabharata and Ramayana, and slowly turns into something you can sit back and watch.
                        </p>
                        <p className="text-sm md:text-base text-[#e8c9a0]/85 leading-relaxed">
                            I create my shots in Google Flow, Higgsfield, invideo and Seedance 2.5. Then comes the edit: choosing the right shots, getting the pacing right, adding motion graphics and making the whole thing feel like one film.
                        </p>
                        <p className="text-sm md:text-base text-[#e8c9a0]/85 leading-relaxed">
                            I'm based in Bengaluru and always up for something new. If you have an idea, send me a message and let's make it together.
                        </p>
                        <div className="mt-2 pt-4 border-t border-[#c49260]/20">
                            <p className="text-xs uppercase tracking-[0.2em] text-[#c49260]/80 mb-3">Tools I use</p>
                            <div className="grid grid-cols-4 gap-2">
                                {tools.map((tool) => (
                                    <div key={tool.name} className="group flex flex-col items-center gap-2 text-center cursor-default">
                                        <img src={tool.icon} alt="" className="w-9 h-9 md:w-10 md:h-10 object-contain transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-125 group-hover:drop-shadow-[0_0_12px_rgba(196,146,96,0.7)]" />
                                        <span className="text-[11px] md:text-xs leading-tight text-[#e8c9a0]/85 transition-colors duration-300 group-hover:text-[#c49260]">{tool.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
     );
            
};
