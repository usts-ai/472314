import React from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  title: string;
  data: { label: string; value: number; color: string }[];
  type?: 'bar' | 'line' | 'pie';
  delay?: number;
}

const Chart: React.FC<ChartProps> = ({
  title,
  data,
  type = 'bar',
  delay = 0,
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  if (type === 'bar') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl"
      >
        <h3 className="text-white text-xl font-bold mb-6">{title}</h3>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/80">{item.label}</span>
                <span className="text-white font-semibold">{item.value} m²</span>
              </div>
              <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / maxValue) * 100}%` }}
                  transition={{ duration: 1, delay: delay + index * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'line') {
    const points = data
      .map(
        (item, index) =>
          `${(index / (data.length - 1)) * 100},${100 - (item.value / maxValue) * 100}`
      )
      .join(' ');

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl"
      >
        <h3 className="text-white text-xl font-bold mb-6">{title}</h3>
        <div className="h-64 relative">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay }}
              points={points}
              fill="none"
              stroke={data[0]?.color || '#4A90E2'}
              strokeWidth="2"
            />
            {data.map((item, index) => (
              <motion.circle
                key={item.label}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: delay + index * 0.1 }}
                cx={(index / (data.length - 1)) * 100}
                cy={100 - (item.value / maxValue) * 100}
                r="2"
                fill={item.color}
              />
            ))}
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-white/60">
            {data.map((item) => (
              <span key={item.label}>{item.label}</span>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return null;
};

export default Chart;
