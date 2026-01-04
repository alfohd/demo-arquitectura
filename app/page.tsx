'use client';

import React from 'react';
import {
  Building2,
  Ruler,
  Layers,
  Mail,
  ArrowUpRight,
} from 'lucide-react';

export default function Page() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-[#0B1220] text-gray-200">

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 w-full z-50 bg-[#0B1220]/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <Building2 className="text-blue-400" />
            Estudio Arquitectura
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <button onClick={() => scrollToSection('proyectos')}>Proyectos</button>
            <button onClick={() => scrollToSection('servicios')}>Servicios</button>
            <button onClick={() => scrollToSection('proceso')}>Proceso</button>
            <button onClick={() => scrollToSection('contacto')}>Contacto</button>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="min-h-screen pt-32 px-6 flex items-center">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-light leading-tight">
              Estudio de <span className="text-blue-400">Arquitectura</span>
            </h1>
            <p className="text-gray-400 mt-6 text-lg max-w-xl">
              Diseñamos espacios funcionales y atemporales, combinando estética,
              técnica y contexto urbano.
            </p>

            <div className="flex gap-4 mt-10">
              <button
                onClick={() => scrollToSection('proyectos')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium transition"
              >
                Ver proyectos
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="border border-white/20 hover:border-white/40 px-6 py-3 rounded-full text-sm transition"
              >
                Contactar
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&fit=crop"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ================= PROYECTOS ================= */}
      <section id="proyectos" className="py-32 px-6 bg-[#0E1628]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light mb-16">
            Proyectos <span className="text-blue-400">destacados</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: 'Vivienda Unifamiliar',
                img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&fit=crop',
              },
              {
                title: 'Edificio Corporativo',
                img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&fit=crop',
              },
              {
                title: 'Espacio Comercial',
                img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&fit=crop',
              },
            ].map((p, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={p.img}
                    className="h-72 w-full object-cover group-hover:scale-110 transition"
                  />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <h3 className="font-light">{p.title}</h3>
                  <ArrowUpRight className="text-blue-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICIOS ================= */}
      <section id="servicios" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-16">
            Servicios
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <Service
              icon={<Ruler />}
              title="Diseño arquitectónico"
              text="Conceptualización, anteproyecto y proyecto ejecutivo."
            />
            <Service
              icon={<Layers />}
              title="Planificación urbana"
              text="Análisis del entorno y desarrollo urbano sostenible."
            />
            <Service
              icon={<Building2 />}
              title="Dirección de obra"
              text="Supervisión técnica y control de ejecución."
            />
          </div>
        </div>
      </section>

      {/* ================= PROCESO ================= */}
      <section id="proceso" className="py-32 px-6 bg-[#0E1628]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-light mb-16">
            Nuestro proceso
          </h2>

          <ol className="space-y-10 text-gray-400">
            <li>1. Análisis del sitio y necesidades del cliente</li>
            <li>2. Desarrollo conceptual y diseño preliminar</li>
            <li>3. Proyecto ejecutivo y planificación</li>
            <li>4. Ejecución y acompañamiento de obra</li>
          </ol>
        </div>
      </section>

      {/* ================= CONTACTO ================= */}
      <section id="contacto" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-6">
            Hablemos de tu proyecto
          </h2>
          <p className="text-gray-400 mb-10">
            Escríbenos y construyamos juntos un espacio único.
          </p>

          <button className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full transition">
            <Mail /> Contactar estudio
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        © 2025 Estudio de Arquitectura · Todos los derechos reservados
      </footer>
    </main>
  );
}

/* ================= COMPONENT ================= */
function Service({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="border border-white/10 p-8 rounded-2xl hover:border-blue-400 transition">
      <div className="text-blue-400 mb-4">{icon}</div>
      <h3 className="font-light text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}
