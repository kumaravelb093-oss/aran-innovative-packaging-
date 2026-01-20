"use client"

import Image from "next/image"

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/918610101752?text=I%20would%20like%20to%20request%20a%20quote"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-1 font-bold"
        >
            <div className="relative w-6 h-6">
                <Image
                    src="/whatsapp.svg"
                    alt="WhatsApp"
                    fill
                    className="object-contain" // Use object-contain to be safe
                />
            </div>
            <span>Request Quote</span>
        </a>
    )
}
