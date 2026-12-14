import { useState } from "react";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { BorderBeam } from "../ui/border-beam";

export const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    // "idle" | "sending" | "sent" | "error"
    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Messages are delivered to the inbox below through FormSubmit (formsubmit.co).
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
            const res = await fetch("https://formsubmit.co/ajax/sudhirbairavaa59534@gmail.com", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: `Portfolio contact from ${formData.name}`,
                    _replyto: formData.email,
                    _template: "table",
                    _captcha: "false",
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === false || data.success === "false") throw new Error(data.message || "Failed");
            setStatus("sent");
            setFormData({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    };

    const openEmailApp = () => {
        const mailtoLink = `mailto:sudhirbairavaa59534@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${encodeURIComponent(formData.name)} (${encodeURIComponent(formData.email)})`;
        window.location.href = mailtoLink;
    };

    return (
        <div id="contact" className="w-full min-h-screen flex flex-col items-center justify-start pt-24 gap-4 px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#c49260]/70 font-light">Get in touch</p>
            <h1 className="text-4xl md:text-7xl font-semibold text-[#c49260] tracking-tight text-center">Contact Me</h1>
            <div className="w-16 h-[2px] bg-[#c49260]/40 mt-2"></div>

            <div className="relative rounded-2xl bg-black/40 backdrop-blur-sm p-6 md:p-12 mt-8 md:mt-12 w-full max-w-5xl overflow-hidden">
                <BorderBeam colorFrom="#c49260" colorTo="#d4a373" size={200} duration={10} borderWidth={2} />
                <div className="flex flex-col md:flex-row items-start justify-center gap-8 md:gap-16">
                {/* Contact Info */}
                <div className="flex flex-col gap-6 max-w-sm">
                    <p className="text-base text-[#e8c9a0]/85 leading-relaxed">
                        Have a project in mind or want to collaborate? Feel free to reach out — I'd love to hear from you.
                    </p>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <svg className="w-5 h-5 text-[#c49260]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            <a href="mailto:sudhirbairavaa59534@gmail.com" className="text-[#e8c9a0]/85 hover:text-[#c49260] transition-colors text-sm md:text-base break-all">sudhirbairavaa59534@gmail.com</a>
                        </div>
                        <div className="flex items-center gap-3">
                            <svg className="w-5 h-5 text-[#c49260]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            <span className="text-[#e8c9a0]/85">Bangalore, India</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <svg className="w-5 h-5 text-[#c49260]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            <a href="tel:+919876543210" className="text-[#e8c9a0]/85 hover:text-[#c49260] transition-colors">+91 8217623370</a>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-4 mt-2">
                        <a href="https://www.instagram.com/sudhir_r__?igsh=MWIycnp0NGNocjQ0&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-[#e8c9a0]/70 hover:text-[#c49260] transition-colors">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                        </a>
                    </div>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md">
                    {status === "sent" && (
                        <p className="text-[#c49260] text-sm">Thanks for reaching out! Your message has been sent and I'll get back to you soon.</p>
                    )}
                    {status === "error" && (
                        <p className="text-red-300 text-sm">
                            Sorry, the message couldn't be sent.{" "}
                            <button type="button" onClick={openEmailApp} className="underline hover:text-[#e8c9a0]">Send it by email instead</button>.
                        </p>
                    )}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm text-[#c49260]/70 uppercase tracking-wider">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="bg-white/5 border border-[#c49260]/30 rounded-lg px-4 py-3 text-[#e8c9a0] placeholder-[#e8c9a0]/40 focus:outline-none focus:border-[#c49260] transition-colors"
                            placeholder="Your name"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm text-[#c49260]/70 uppercase tracking-wider">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="bg-white/5 border border-[#c49260]/30 rounded-lg px-4 py-3 text-[#e8c9a0] placeholder-[#e8c9a0]/40 focus:outline-none focus:border-[#c49260] transition-colors"
                            placeholder="Your email"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="message" className="text-sm text-[#c49260]/70 uppercase tracking-wider">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="bg-white/5 border border-[#c49260]/30 rounded-lg px-4 py-3 text-[#e8c9a0] placeholder-[#e8c9a0]/40 focus:outline-none focus:border-[#c49260] transition-colors resize-none"
                            placeholder="Tell me about your project..."
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="mt-2 px-6 py-3 bg-[#c49260] text-black font-medium rounded-lg hover:bg-[#d4a373] transition-colors disabled:opacity-60 disabled:cursor-wait"
                    >
                        {status === "sending" ? "Sending..." : "Send Message"}
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
};
