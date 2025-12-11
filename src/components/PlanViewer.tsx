import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PlanViewer: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const tools = [
    { id: 'select', label: 'Sélectionner', icon: '↖' },
    { id: 'polygon', label: 'Polygone', icon: '⬟' },
    { id: 'delete', label: 'Supprimer', icon: '✕' },
    { id: 'measure', label: 'Mesurer', icon: '📏' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h3 className="text-white text-xl md:text-2xl font-bold mb-4 md:mb-0">
          Visualisation du plan
        </h3>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <motion.button
              key={tool.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedTool(tool.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedTool === tool.id
                  ? 'bg-[#4A90E2] text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              <span className="mr-2">{tool.icon}</span>
              {tool.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-[#7D7D7D]/20 to-[#355E3B]/20 rounded-xl overflow-hidden border border-white/10 min-h-[400px] md:min-h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop"
          alt="Plan architectural"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center p-8"
          >
            <div className="w-24 h-24 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
              <svg
                className="w-12 h-12 text-white/60"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-white/80 text-lg font-semibold mb-2">
              Plan chargé
            </p>
            <p className="text-white/60 text-sm">
              Utilisez les outils pour corriger les surfaces
            </p>
          </motion.div>
        </div>

        <AnimatePresence>
          {selectedTool && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute top-4 right-4 bg-[#4A90E2] text-white px-4 py-2 rounded-lg shadow-lg"
            >
              Outil actif : {tools.find((t) => t.id === selectedTool)?.label}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Surface brute', value: '245.8 m²', color: '#4A90E2' },
          { label: 'Surface nette', value: '198.3 m²', color: '#355E3B' },
          { label: 'Ouvertures', value: '12', color: '#D2B48C' },
          { label: 'Matériaux', value: '47.5 m²', color: '#7D7D7D' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="bg-white/5 rounded-lg p-4 border border-white/10"
          >
            <p className="text-white/60 text-xs mb-1">{stat.label}</p>
            <p className="text-white text-lg font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PlanViewer;
