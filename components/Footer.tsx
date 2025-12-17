import React from 'react';
import { APP_NAME, ADDRESS, PHONE_NUMBERS, OPENING_HOURS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white font-serif font-bold text-lg">A</div>
                    <h3 className="text-white font-serif text-2xl font-bold">{APP_NAME}</h3>
                </div>
                <p className="text-sm leading-relaxed mb-6 text-slate-400">
                    Experience the true taste of tradition. {APP_NAME} brings you the finest selection of Indian and Chinese delicacies, crafted with love and authentic spices.
                </p>
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all cursor-pointer">
                        <span className="sr-only">Facebook</span>
                        F
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all cursor-pointer">
                        <span className="sr-only">Instagram</span>
                        I
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all cursor-pointer">
                        <span className="sr-only">Twitter</span>
                        X
                    </div>
                </div>
            </div>
            <div>
                <h4 className="text-white font-bold text-lg mb-6 border-b border-brand-primary/30 inline-block pb-1">Opening Hours</h4>
                <ul className="text-sm space-y-4">
                    <li className="flex justify-between border-b border-slate-900 pb-2">
                        <span className="font-semibold text-brand-primary">{OPENING_HOURS}</span>
                    </li>
                    <li className="text-xs text-slate-500 mt-2 italic">
                        Happy to serve you every day of the week!
                    </li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold text-lg mb-6 border-b border-brand-primary/30 inline-block pb-1">Contact Us</h4>
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-brand-primary mt-1 shrink-0">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        <p className="text-sm">{ADDRESS}</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-brand-primary shrink-0">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                        <div className="flex flex-col gap-1">
                            {PHONE_NUMBERS.map((num, idx) => (
                                <a key={idx} href={`tel:${num}`} className="text-sm hover:text-white transition-colors">{num}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
            <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            </div>
        </div>
    </footer>
  );
};

export default Footer;