import React from 'react';
import { Heart, MapPin, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Col 1: Brand Info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="font-bold text-white text-lg tracking-wide">WE DONATE</span>
              <span className="text-xs bg-emerald-900/80 text-emerald-300 font-bold px-2 py-0.5 ml-2 rounded">ADAMA</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            The official Customer Social Responsibility (CSR) portal for Adama city. Dedicated to transparent donation tracking, corporate matching, and community transformation.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/50">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Audited & verified by Adama City Social Affairs Board</span>
          </div>
        </div>

        {/* Col 2: Priority Causes */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Adama CSR Focus</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><a href="#campaigns" className="hover:text-emerald-400 transition">Digital Classrooms & STEM Libraries</a></li>
            <li><a href="#campaigns" className="hover:text-emerald-400 transition">Green Adama Corridor Afforestation</a></li>
            <li><a href="#campaigns" className="hover:text-emerald-400 transition">Adama Hospital Maternal Emergency Care</a></li>
            <li><a href="#campaigns" className="hover:text-emerald-400 transition">Clean Drinking Borehole Wells</a></li>
            <li><a href="#campaigns" className="hover:text-emerald-400 transition">Community Food Assistance Drives</a></li>
          </ul>
        </div>

        {/* Col 3: Payment Partners */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Payment & Match Partners</h4>
          <p className="text-xs text-slate-400 mb-3">Instant local checkout supported via:</p>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-300">
            <div className="bg-slate-800 p-2 rounded text-center border border-slate-700">Telebirr</div>
            <div className="bg-slate-800 p-2 rounded text-center border border-slate-700">Chapa SDK</div>
            <div className="bg-slate-800 p-2 rounded text-center border border-slate-700">CBE Birr</div>
            <div className="bg-slate-800 p-2 rounded text-center border border-slate-700">Direct Bank Transfer</div>
          </div>
        </div>

        {/* Col 4: Contact & Office */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Adama Secretariat</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Adama City Administration Building, Kebele 02, Adama, Oromia</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+251 22 111 8900 / +251 91 234 5678</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>csr@wedonate-adama.gov.et</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="container mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} We Donate Adama. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">CSR Audit Guidelines</a>
          <a href="#" className="hover:underline">Terms of Transparency</a>
        </div>
      </div>
    </footer>
  );
};
