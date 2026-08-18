import React from 'react';
import { ProofOfImpact } from '../types';
import { ShieldCheck, Calendar, FileText } from 'lucide-react';

interface ProofOfWorkGalleryProps {
  proofs: ProofOfImpact[];
}

export const ProofOfWorkGallery: React.FC<ProofOfWorkGalleryProps> = ({ proofs }) => {
  return (
    <div className="space-y-6">
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Verified Proof of Impact & Expenditures</h3>
          <p className="text-xs text-slate-500">Every project milestone includes audited receipt receipts, photos, and field inspections.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {proofs.map((proof) => (
          <div key={proof.id} className="glass-panel p-5 border border-slate-200 bg-white rounded-2xl space-y-4">
            
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  {proof.milestone_name}
                </span>
                <h4 className="font-bold text-slate-900 text-base mt-1.5">{proof.title}</h4>
              </div>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                {proof.amount_spent.toLocaleString()} ETB Spent
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {proof.description}
            </p>

            {proof.image_urls && proof.image_urls.length > 0 && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {proof.image_urls.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Proof ${idx}`}
                    className="w-full h-32 object-cover rounded-xl border border-slate-200 shadow-sm"
                  />
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {new Date(proof.created_at || Date.now()).toLocaleDateString()}
              </span>

              {proof.invoice_url && (
                <a
                  href={proof.invoice_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-700 font-semibold flex items-center gap-1 hover:underline"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Audited Invoice PDF
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
