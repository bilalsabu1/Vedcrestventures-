
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Globe, Factory, ShieldCheck, TrendingUp, Flag, Shirt, Scissors, Package } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000" 
            alt="Apparel Manufacturing" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Building the Future of <br /> Apparel Manufacturing
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Vedcrest Ventures: A legacy of quality, compliance, and global export excellence.
          </p>
          <Link 
            to="/capacity" 
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all group"
          >
            Learn More
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Legacy Stats Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 block">Our Legacy</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-snug">
                A well-equipped garments exporter since 2008.
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Established in 2008, Vedcrest Ventures has evolved from a humble beginning into a well-equipped garments exporter. Over the years, we have scaled our operations to meet international demands, combining advanced machinery with skilled craftsmanship.
              </p>
              <Link to="/capacity" className="text-blue-600 font-semibold hover:underline inline-flex items-center">
                Read our full history <ChevronRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'PIECES / MONTH', value: '50,000' },
                { label: 'YEARLY TURNOVER', value: '$2M' },
                { label: 'GARMENT MACHINES', value: '80+' },
                { label: 'AUXILIARY MACHINES', value: '20+' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-slate-50 p-8 rounded-xl border border-slate-100 transition-all hover:shadow-md">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-xs font-bold text-slate-400 tracking-wider uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Flag className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Mission</h2>
          <blockquote className="text-2xl font-medium text-slate-600 leading-relaxed italic">
            "To deliver world-class apparel manufacturing solutions by integrating sustainable practices, operational excellence, and uncompromising quality to drive growth for our partners globally."
          </blockquote>
        </div>
      </section>

      {/* Capabilities Snapshot */}
      <section id="capabilities" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Capabilities Snapshot</h2>
              <p className="text-slate-500">Comprehensive solutions for the global apparel market.</p>
            </div>
            <Link to="/capacity" className="mt-4 md:mt-0 text-blue-600 font-semibold hover:underline inline-flex items-center border border-blue-100 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
              View All Capabilities
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: 'Manufacturing', icon: Factory, desc: 'High-volume garment construction with precision engineering.' },
              { title: 'Export Operations', icon: Globe, desc: 'Seamless logistics delivering to international markets.' },
              { title: 'Quality Assurance', icon: ShieldCheck, desc: 'Strict adherence to international safety and ethical standards.' },
              { title: 'Operational Scaling', icon: TrendingUp, desc: 'Flexible production lines that adapt rapidly to demand.' }
            ].map((cap, idx) => (
              <div key={idx} className="p-8 rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all group bg-white">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <cap.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{cap.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Operational Infrastructure</h2>
              <p className="text-slate-500">Built for scale. Engineered for quality.</p>
            </div>
            <Link to="/capacity" className="mt-4 md:mt-0 text-blue-600 font-semibold hover:underline inline-flex items-center">
              View Capacity & Infrastructure <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Production Floor', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800' },
              { title: 'Logistics Hub', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800' },
              { title: 'Facilities', img: 'https://images.unsplash.com/photo-1556761175-4b46a572b186?auto=format&fit=crop&q=80&w=800' }
            ].map((infra, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-2xl aspect-[4/3] shadow-lg">
                <img src={infra.img} alt={infra.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <h3 className="text-white text-xl font-bold">{infra.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Brands</h2>
          <p className="text-slate-500 mb-16">Driving innovation through our specialized sub-brands.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {['VedWear', 'CrestLine', 'V-Logistics', 'EcoVed'].map((brand, idx) => (
              <div key={idx} className="border-2 border-dashed border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center hover:border-blue-300 hover:bg-slate-50 transition-all cursor-default grayscale hover:grayscale-0">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Shirt className="w-6 h-6 text-slate-400" />
                </div>
                <span className="font-bold text-slate-400 text-sm tracking-widest">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-blue-50">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-12 md:p-20 text-center shadow-sm border border-blue-100">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Ready to scale your production?</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Partner with Vedcrest Ventures for world-class manufacturing standards and reliable export capabilities.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/contact" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Contact Us
            </Link>
            <Link to="/brands" className="bg-slate-50 text-slate-600 px-10 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all">
              View Brands
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
