
import React from 'react';
// Added TrendingUp and Factory to the lucide-react imports to fix "Cannot find name" errors.
import { Scissors, Shirt, Package, ShieldCheck, Cog, Zap, MapPin, ExternalLink, ChevronRight, CheckCircle2, TrendingUp, Factory } from 'lucide-react';

const Capacity: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=2000" 
            alt="Factory Floor" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Capacity & Infrastructure</h1>
          <p className="text-xl text-gray-300">Built for Scale. Engineered for Quality.</p>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">End-to-End Manufacturing Process</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Our streamlined workflow ensures precision at every stage, from raw material to final shipment, utilizing automated systems for maximum efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Embroidery', icon: Cog, desc: 'Precision detailing with multi-head machines capable of complex patterns.' },
              { name: 'Cutting', icon: Scissors, desc: 'Automated efficiency for fabric optimization and waste reduction.' },
              { name: 'Stitching', icon: Shirt, desc: 'High-volume assembly lines equipped with Juki & Brother machinery.' },
              { name: 'Checking', icon: ShieldCheck, desc: 'Rigorous 100% Quality Assurance protocols at every checkpoint.' },
              { name: 'Ironing', icon: Zap, desc: 'Industrial steam processing and finishing for retail-ready presentation.' },
              { name: 'Packing', icon: Package, desc: 'Global logistics ready packaging with barcode integration.' }
            ].map((proc, idx) => (
              <div key={idx} className="p-8 rounded-xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <proc.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{proc.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{proc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Types & Capacity */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Product Types & Capacity</h2>
              <p className="text-slate-500">Monthly output estimates for our core categories.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-8">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Shirt className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1 block">Basic Category</span>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Basic T-shirts</h3>
                <p className="text-slate-500 text-lg">50,000 units <span className="text-sm">/ month</span></p>
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-8">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1 block">Premium Category</span>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Fancy Garments</h3>
                <p className="text-slate-500 text-lg">30,000 units <span className="text-sm">/ month</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Profile */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Products - Profile</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Extensive experience in manufacturing all kinds of knitted and woven garments, catering to global quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl p-10">
              <div className="flex items-center mb-8">
                <Shirt className="w-6 h-6 text-blue-600 mr-4" />
                <h3 className="text-xl font-bold text-slate-900">Basic Products</h3>
              </div>
              <ul className="grid grid-cols-1 gap-4">
                {['T-shirts & Polo shirts', 'Sweatshirts', 'Woven shirts', 'Pajama sets & Nightwear', 'Leggings & Casual wear'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-12 text-xs italic text-slate-400">Specialized in cotton blends for men, ladies, children, and babies.</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-10">
              <div className="flex items-center mb-8">
                <ShieldCheck className="w-6 h-6 text-blue-600 mr-4" />
                <h3 className="text-xl font-bold text-slate-900">Fancy Products</h3>
              </div>
              <ul className="grid grid-cols-1 gap-4">
                {['Fleeced winter jackets', 'Sports sets & Performance wear', 'Sequence & Gemstone work', 'Embroidery & Fancy stitches', 'Transfer & Metallic prints'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-12 text-xs italic text-slate-400">High-value additions including detailed handwork and technical printing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Machinery */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Advanced Machinery & Systems</h2>
              <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                Our facility is powered by the latest in textile engineering. We invest heavily in technology to ensure consistent quality and worker safety.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <Cog className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Top-tier Equipment</h4>
                    <p className="text-sm text-slate-500">Equipped with industry-leading Juki, Brother, and Pegasus machines for varied stitch requirements.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">ERP Integration</h4>
                    <p className="text-sm text-slate-500">Real-time production tracking via integrated ERP systems ensuring transparency and deadline adherence.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Power Backup</h4>
                    <p className="text-sm text-slate-500">100% generator backup to ensure uninterrupted production cycles regardless of grid status.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1596460655901-b5413346b048?auto=format&fit=crop&q=80&w=400" alt="Sewing Machine" className="rounded-2xl shadow-xl w-full h-[300px] object-cover" />
                <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=400" alt="Garment Inspection" className="rounded-2xl shadow-xl w-full h-[200px] object-cover" />
              </div>
              <div className="pt-12 space-y-4">
                <img src="https://images.unsplash.com/photo-1551821426-38446c827b50?auto=format&fit=crop&q=80&w=400" alt="Cutting Process" className="rounded-2xl shadow-xl w-full h-[200px] object-cover" />
                <img src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&q=80&w=400" alt="Finished Product" className="rounded-2xl shadow-xl w-full h-[300px] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Locations</h2>
            <p className="text-slate-500">Strategically located for operational efficiency and logistical access.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            <div className="lg:w-1/3 space-y-6">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 h-[280px]">
                <div className="flex items-center mb-6">
                  <div className="p-2 bg-blue-100 rounded text-blue-600 mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900">Office</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-sm font-bold text-slate-900">Kochi, Kerala</p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    4th floor, Jomer symphony, Ponnurunni<br />
                    Vyttila - 682019<br />
                    Kochi, Kerala
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 h-[320px]">
                <div className="flex items-center mb-6">
                  <div className="p-2 bg-blue-100 rounded text-blue-600 mr-4">
                    <Factory className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900">VEDCREST VENTURES (Production)</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-sm font-bold text-slate-900">Tirupur, Tamil Nadu</p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    No: 1/1449-C, Sivasakthi Nagar<br />
                    Kaali Kumarasamy Kovil Backside, Veerapandi<br />
                    Tirupur, Tamil Nadu - 641604
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 relative rounded-3xl overflow-hidden min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&q=80&w=1200" 
                alt="Map View Placeholder" 
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-[2px] flex items-center justify-center">
                <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-xl flex items-center hover:bg-blue-50 transition-colors">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  View on Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capacity;
