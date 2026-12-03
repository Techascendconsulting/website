import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FinalCtaStrip() {
  return (
    <section className="py-12 bg-gradient-to-r from-purple-700 to-purple-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Talk to Tech Ascend</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/apply" className="inline-flex items-center bg-[#CBEA00] text-slate-950 px-6 py-3 rounded-xl font-semibold hover:brightness-95">
            Register your interest <ArrowRight aria-hidden="true" className="ml-2 w-4 h-4" />
          </Link>
          <Link to="/contact" className="inline-flex items-center border border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-purple-800">
            Make a business enquiry <ArrowRight aria-hidden="true" className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
