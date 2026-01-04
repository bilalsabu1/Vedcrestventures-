
import React from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Globe, Truck, Recycle, Plus, ExternalLink } from 'lucide-react';

const Brands: React.FC = () => {
  const brands = [
    {
      name: 'Vertex Apparel',
      category: 'PERFORMANCE WEAR',
      icon: Shirt,
      desc: 'High-performance athletic and casual wear engineered for durability and comfort.',
      img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'CrestLine Textiles',
      category: 'FABRIC SOURCING',
      icon: Recycle,
      desc: 'Premium sustainable fabric sourcing and textile development for global designers.',
      img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'V-Export Logistics',
      category: 'GLOBAL DISTRIBUTION',
      icon: Globe,
      desc: 'Seamless supply chain and logistics solutions for rapid global distribution.',
      img: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">Our Brands</h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              Delivering excellence across apparel manufacturing and export sectors through our specialized portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brands.map((brand, idx) => (
              <div key={idx} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 transition-all hover:shadow-xl">
                <div className="h-48 overflow-hidden relative">
                  <img src={brand.img} alt={brand.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-slate-100 group-hover:bg-transparent transition-colors flex items-center justify-center">
                    {!brand.img && <brand.icon className="w-12 h-12 text-slate-300" />}
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-2 block">{brand.category}</span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{brand.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{brand.desc}</p>
                  <div className="pt-6 border-t border-slate-200">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operated by Vedcrest Ventures</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Future Ventures Placeholder */}
            <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center transition-colors hover:bg-slate-100">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-400">Future Ventures</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between shadow-sm border border-blue-100">
            <div className="max-w-2xl text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Partner With Us</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Interested in collaborating with one of our brands? Let's discuss how we can work together to build mutual success.
              </p>
            </div>
            <Link to="/contact" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Brands;
