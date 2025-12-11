import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import FileUpload from '../components/FileUpload';
import Chart from '../components/Chart';
import PlanViewer from '../components/PlanViewer';

const Dashboard: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const [stats] = useState([
    {
      title: 'Plans traités',
      value: '1,247',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      color: '#4A90E2',
      trend: { value: '+12%', isPositive: true },
    },
    {
      title: 'Surface totale',
      value: '45,892 m²',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
          />
        </svg>
      ),
      color: '#355E3B',
      trend: { value: '+8%', isPositive: true },
    },
    {
      title: 'Temps économisé',
      value: '342h',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: '#D2B48C',
    },
    {
      title: 'Précision',
      value: '98.5%',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: '#7D7D7D',
    },
  ]);

  const chartData = [
    { label: 'Jan', value: 1200, color: '#4A90E2' },
    { label: 'Fév', value: 1500, color: '#4A90E2' },
    { label: 'Mar', value: 1800, color: '#4A90E2' },
    { label: 'Avr', value: 2100, color: '#4A90E2' },
    { label: 'Mai', value: 2400, color: '#4A90E2' },
    { label: 'Jun', value: 2800, color: '#4A90E2' },
  ];

  const surfaceData = [
    { label: 'Façades', value: 245.8, color: '#4A90E2' },
    { label: 'Ouvertures', value: 47.5, color: '#D2B48C' },
    { label: 'Surface nette', value: 198.3, color: '#355E3B' },
  ];

  useEffect(() => {
    document.body.style.overflowX = 'hidden';
    return () => {
      document.body.style.overflowX = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7D7D7D] via-[#4A90E2]/20 to-[#355E3B] overflow-x-hidden">
      <Header />

      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10 opacity-20"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop')",
          }}
        />
      </motion.div>

      <main className="pt-20 md:pt-24">
        <section id="accueil" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Automatisez vos calculs de
              <br />
              <span className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] bg-clip-text text-transparent">
                surfaces dans le bâtiment
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8"
            >
              Importez vos plans DWG, DXF ou PDF, extrayez automatiquement les
              surfaces, détectez les ouvertures et exportez vos résultats en
              quelques clics.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow"
              >
                Commencer maintenant
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-lg font-semibold text-lg border border-white/20 hover:bg-white/20 transition-colors"
              >
                Voir la démo
              </motion.button>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {stats.map((stat, index) => (
              <StatCard key={stat.title} {...stat} delay={index * 0.1} />
            ))}
          </div>
        </section>

        <section id="import" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
              Importation et traitement
            </h2>
            <FileUpload />
          </motion.div>
        </section>

        <section id="analyse" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
              Analyse et correction
            </h2>
            <PlanViewer />
          </motion.div>
        </section>

        <section id="resultats" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
              Résultats et statistiques
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-8">
              <Chart
                title="Évolution mensuelle"
                data={chartData}
                type="line"
                delay={0.2}
              />
              <Chart
                title="Répartition des surfaces"
                data={surfaceData}
                type="bar"
                delay={0.4}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 shadow-xl"
            >
              <h3 className="text-white text-xl md:text-2xl font-bold mb-6">
                Export des résultats
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { format: 'CSV', icon: '📊', desc: 'Format tableur standard' },
                  { format: 'Excel', icon: '📈', desc: 'Fichier .xlsx complet' },
                  { format: 'JSON', icon: '🔧', desc: 'Données structurées' },
                ].map((exportOption, index) => (
                  <motion.button
                    key={exportOption.format}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl p-6 text-center transition-all"
                  >
                    <span className="text-4xl mb-3 block">{exportOption.icon}</span>
                    <h4 className="text-white font-bold text-lg mb-2">
                      {exportOption.format}
                    </h4>
                    <p className="text-white/60 text-sm">{exportOption.desc}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
