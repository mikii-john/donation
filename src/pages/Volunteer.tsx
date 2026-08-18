import React, { useState } from 'react';
import { UserCheck, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Volunteer: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('tree_planting');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container py-10 space-y-12">
      
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white rounded-3xl p-8 sm:p-12 space-y-3">
        <span className="tag-badge bg-emerald-900/70 text-emerald-200 border border-emerald-600/40">
          Adama Community Field Force
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold">
          Join Local Adama Field Volunteer Drives
        </h1>
        <p className="text-emerald-100 text-sm max-w-2xl">
          Lend a helping hand for weekend tree planting drives, library setup at Kebele 04, clean water borehole inaugurations, and health camp logistics.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">Upcoming Field Initiatives in Adama</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-panel p-6 border border-slate-200 bg-white space-y-3">
            <span className="tag-badge tag-environment">Environment</span>
            <h3 className="font-bold text-slate-900 text-lg">Expressway Tree Planting Drive</h3>
            <div className="text-xs text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-emerald-600" /> Saturday, Next Weekend</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> Adama Express Corridor, Kebele 08</p>
            </div>
            <p className="text-xs text-slate-600">Planting 2,500 acacia saplings with drip irrigation protection.</p>
          </div>

          <div className="glass-panel p-6 border border-slate-200 bg-white space-y-3">
            <span className="tag-badge tag-education">Education</span>
            <h3 className="font-bold text-slate-900 text-lg">Kebele 04 Computer Lab Assembly</h3>
            <div className="text-xs text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-emerald-600" /> Sunday Afternoon</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> Kebele 04 Primary School</p>
            </div>
            <p className="text-xs text-slate-600">Unboxing 25 desktop computers and setting up digital library shelves.</p>
          </div>

          <div className="glass-panel p-6 border border-slate-200 bg-white space-y-3">
            <span className="tag-badge tag-healthcare">Healthcare</span>
            <h3 className="font-bold text-slate-900 text-lg">Hospital Maternal Kit Distribution</h3>
            <div className="text-xs text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-emerald-600" /> Next Friday</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> Adama General Hospital</p>
            </div>
            <p className="text-xs text-slate-600">Handing out nutritional packs and registration vouchers for mothers.</p>
          </div>

        </div>
      </div>

      <div className="glass-panel p-8 sm:p-12 max-w-2xl mx-auto bg-white border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Sign Up as an Adama Volunteer</h2>
          <p className="text-xs text-slate-500">We will notify you via SMS/Email before every local field drive.</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Marta Tadesse"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="marta@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (SMS Alert)</label>
                <input
                  type="tel"
                  placeholder="+251 9..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Interest Area</label>
              <select
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
              >
                <option value="tree_planting">Tree Planting & Gardening</option>
                <option value="it_support">Computer & IT Assembly</option>
                <option value="logistics">Field Logistics & Event Help</option>
                <option value="medical_support">Medical & First Aid Assistance</option>
              </select>
            </div>

            <button type="submit" className="btn-primary w-full py-3.5 text-base justify-center mt-2">
              <UserCheck className="w-5 h-5" />
              Register for Volunteer Drive
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Welcome to the Adama Volunteer Corps!</h3>
            <p className="text-xs text-slate-600">
              Thank you, <strong>{name}</strong>! You will receive meeting point notifications for the next field initiative.
            </p>
          </div>
        )}

      </div>

    </div>
  );
};
