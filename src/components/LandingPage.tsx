import { motion } from "motion/react";
import { Wrench, Gauge, ShieldCheck, Clock, Mail, Phone, MapPin, Menu, X, User, LogIn } from "lucide-react";
import { useState } from "react";

interface LandingPageProps {
  onShowLogin: () => void;
  onShowRegister: () => void;
}

export function LandingPage({ onShowLogin, onShowRegister }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    año: "",
    marca: "",
    telefono: "",
    mensaje: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de envío de correo
    console.log("Formulario de contacto enviado:", formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        nombre: "",
        email: "",
        año: "",
        marca: "",
        telefono: "",
        mensaje: "",
      });
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER / NAVIGATION */}
      <header className="bg-[#1A1A1A] text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-lg flex items-center justify-center">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl">AutoTech Manager</h1>
                <p className="text-xs text-gray-400">Pro</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <button onClick={() => scrollToSection("inicio")} className="hover:text-[#F39200] transition-colors font-medium">
                Inicio
              </button>
              <button onClick={() => scrollToSection("nosotros")} className="hover:text-[#F39200] transition-colors font-medium">
                Nosotros
              </button>
              <button onClick={() => scrollToSection("precios")} className="hover:text-[#F39200] transition-colors font-medium">
                Precios
              </button>
              <button onClick={() => scrollToSection("servicios")} className="hover:text-[#F39200] transition-colors font-medium">
                Servicios
              </button>
              <button onClick={() => scrollToSection("marcas")} className="hover:text-[#F39200] transition-colors font-medium">
                Marcas
              </button>
              <button onClick={() => scrollToSection("contacto")} className="hover:text-[#F39200] transition-colors font-medium">
                Contacto
              </button>
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={onShowLogin}
                className="text-sm hover:text-[#F39200] transition-colors flex items-center gap-2 font-medium"
              >
                <LogIn className="w-4 h-4" />
                Iniciar Sesión
              </button>
              <button
                onClick={onShowRegister}
                className="text-sm hover:text-[#F39200] transition-colors flex items-center gap-2 font-medium"
              >
                <User className="w-4 h-4" />
                Registrarse
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("contacto")}
                className="bg-[#F39200] hover:bg-[#d97f00] px-6 py-3 rounded-lg font-bold transition-colors"
              >
                AGENDE SU CITA
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-6 pb-4 border-t border-gray-700 pt-4"
            >
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection("inicio")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Inicio
                </button>
                <button onClick={() => scrollToSection("nosotros")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Nosotros
                </button>
                <button onClick={() => scrollToSection("precios")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Precios
                </button>
                <button onClick={() => scrollToSection("servicios")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Servicios
                </button>
                <button onClick={() => scrollToSection("marcas")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Marcas
                </button>
                <button onClick={() => scrollToSection("contacto")} className="text-left hover:text-[#F39200] transition-colors font-medium">
                  Contacto
                </button>
                <div className="flex flex-col gap-3 pt-4 border-t border-gray-700">
                  <button onClick={onShowLogin} className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg font-medium transition-colors text-left">
                    Iniciar Sesión
                  </button>
                  <button onClick={onShowRegister} className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg font-medium transition-colors text-left">
                    Registrarse
                  </button>
                  <button
                    onClick={() => scrollToSection("contacto")}
                    className="bg-[#F39200] hover:bg-[#d97f00] px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    AGENDE SU CITA
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="inicio"
        className="relative h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1760317890314-e964ffd7e6a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwcmVwYWlyJTIwc2hvcCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3Njc2NTAzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Reparación, Mantenimiento y Servicio Profesional
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-gray-300"
          >
            Especialistas en mecánica automotriz desde 2010
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(243, 146, 0, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("contacto")}
            className="bg-[#F39200] hover:bg-[#d97f00] px-12 py-5 rounded-lg font-bold text-xl transition-colors shadow-2xl"
          >
            AGENDE UNA CITA
          </motion.button>
        </div>
      </section>

      {/* SERVICIOS DESTACADOS */}
      <section id="servicios" className="bg-[#1A1A1A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-gray-400">Calidad y profesionalismo en cada servicio</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Wrench,
                title: "Mecánica Especializada",
                description: "Diagnóstico y reparación de motor, transmisión y sistemas mecánicos",
              },
              {
                icon: Gauge,
                title: "Amortiguadores y Frenos",
                description: "Mantenimiento y cambio de sistema de suspensión y frenado",
              },
              {
                icon: ShieldCheck,
                title: "Servicio Profesional",
                description: "Técnicos certificados con experiencia en todas las marcas",
              },
              {
                icon: Clock,
                title: "Atención Rápida",
                description: "Servicio eficiente sin comprometer la calidad del trabajo",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#2A2A2A] p-8 rounded-xl hover:bg-[#333333] transition-all border border-gray-800 hover:border-[#F39200] text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-6">
                Sobre AutoTech Manager Pro
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Somos un taller automotriz con más de 15 años de experiencia en el sector. Nuestro equipo de
                mecánicos certificados está comprometido con brindar el mejor servicio a cada cliente.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Utilizamos tecnología de punta para diagnósticos precisos y contamos con refacciones originales
                para garantizar la calidad de nuestro trabajo.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F39200] rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Técnicos Certificados</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F39200] rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Garantía en Todos los Servicios</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F39200] rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Refacciones Originales</span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1619642737579-a7474bee1044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBtYWludGVuYW5jZSUyMG1lY2hhbmljJTIwZ2FyYWdlfGVufDF8fHx8MTc2NzY1MDMzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Taller profesional"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRECIOS */}
      <section id="precios" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-4">Nuestros Precios</h2>
            <p className="text-xl text-gray-600">Transparencia y calidad garantizada</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Mantenimiento Básico",
                price: "$850",
                features: ["Cambio de aceite", "Revisión de frenos", "Inspección general", "Rotación de llantas"],
              },
              {
                name: "Mantenimiento Premium",
                price: "$1,500",
                features: ["Todo lo del básico", "Cambio de filtros", "Alineación y balanceo", "Diagnóstico computarizado"],
                highlighted: true,
              },
              {
                name: "Reparación Mayor",
                price: "Desde $3,000",
                features: ["Diagnóstico especializado", "Reparación de motor", "Transmisión", "Garantía extendida"],
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${
                  plan.highlighted
                    ? "bg-gradient-to-br from-[#F39200] to-[#FFA726] text-white scale-105"
                    : "bg-white text-gray-700"
                } rounded-2xl p-8 shadow-xl border-2 ${
                  plan.highlighted ? "border-[#F39200]" : "border-gray-200"
                }`}
              >
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="text-5xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <ShieldCheck className={`w-5 h-5 ${plan.highlighted ? "text-white" : "text-[#F39200]"}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToSection("contacto")}
                  className={`w-full py-3 rounded-lg font-bold transition-colors ${
                    plan.highlighted
                      ? "bg-white text-[#F39200] hover:bg-gray-100"
                      : "bg-[#F39200] text-white hover:bg-[#d97f00]"
                  }`}
                >
                  Agendar Cita
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARCAS */}
      <section id="marcas" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-4">Marcas que Atendemos</h2>
            <p className="text-xl text-gray-600">Especializados en todas las marcas principales</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {["Toyota", "Honda", "Nissan", "Ford", "Chevrolet", "Volkswagen", "Mazda", "Hyundai", "Kia", "BMW", "Mercedes", "Audi"].map(
              (brand, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-gray-100 rounded-xl p-6 flex items-center justify-center hover:bg-[#F39200] hover:text-white transition-all font-bold text-lg border-2 border-gray-200 hover:border-[#F39200]"
                >
                  {brand}
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO / AGENDAR CITA */}
      <section id="contacto" className="bg-[#1A1A1A] text-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Agende una cita o pregunte a los expertos</h2>
            <p className="text-xl text-gray-400">Nuestro equipo está listo para atenderle</p>
          </motion.div>

          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-600 text-white p-8 rounded-2xl text-center"
            >
              <ShieldCheck className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">¡Mensaje Enviado!</h3>
              <p className="text-lg">Nos pondremos en contacto con usted pronto.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmitContact}
              className="bg-[#2A2A2A] p-10 rounded-2xl border border-gray-700"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Nombre Completo</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white"
                    placeholder="Juan Pérez"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white"
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Año del Auto</label>
                  <input
                    type="text"
                    value={formData.año}
                    onChange={(e) => setFormData({ ...formData, año: e.target.value })}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white"
                    placeholder="2020"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Marca del Auto</label>
                  <input
                    type="text"
                    value={formData.marca}
                    onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white"
                    placeholder="Toyota"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-3">Teléfono</label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white"
                    placeholder="+52 555 1234 5678"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-3">Mensaje / Descripción del Servicio</label>
                  <textarea
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F39200] focus:border-transparent text-white resize-none"
                    placeholder="Describa el servicio que necesita..."
                    required
                  />
                </div>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#F39200] hover:bg-[#d97f00] px-8 py-5 rounded-lg font-bold text-xl transition-colors shadow-xl"
              >
                ENVIAR SOLICITUD
              </motion.button>
            </motion.form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#F39200] to-[#FFA726] rounded-lg flex items-center justify-center">
                  <Wrench className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl">AutoTech Manager</h3>
                  <p className="text-xs text-gray-400">Pro</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Su taller de confianza para mantenimiento y reparación automotriz profesional.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contacto</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#F39200]" />
                  <span className="text-gray-400">+52 555 1234 5678</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F39200]" />
                  <span className="text-gray-400">contacto@autotechmanager.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#F39200]" />
                  <span className="text-gray-400">Ciudad de México, México</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Horario</h4>
              <div className="space-y-2 text-gray-400">
                <p>Lunes - Viernes: 8:00 AM - 7:00 PM</p>
                <p>Sábado: 9:00 AM - 3:00 PM</p>
                <p>Domingo: Cerrado</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2026 AutoTech Manager Pro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
