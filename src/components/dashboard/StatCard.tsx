import React from 'react';
import { motion } from 'framer-motion';
import { Statistic } from '../../data/mockData';

interface StatCardProps {
  stat: Statistic;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 10px 30px -5px rgba(0, 45, 98, 0.15)',
        transition: { duration: 0.2 }
      }}
    >
      <div className="absolute top-0 right-0 h-24 w-24 -mr-8 -mt-8 opacity-5">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#002D62" className="w-full h-full">
          <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v9.375c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v4.875c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 18Z" />
        </svg>
      </div>

      <h3 className="text-gray-500 font-medium text-sm mb-1">{stat.name}</h3>
      <p className="text-3xl font-bold text-gray-800">
        {typeof stat.value === 'number' && stat.name.includes('Taux') 
          ? `${stat.value}%`
          : stat.name.includes('Temps') 
            ? `${stat.value} min`
            : stat.value.toLocaleString()}
      </p>

      <div className="flex items-center mt-2">
        <div 
          className={`flex items-center ${
            stat.trend === 'up' 
              ? 'text-green-500' 
              : stat.trend === 'down' 
                ? stat.name.includes('Taux') ? 'text-green-500' : 'text-red-500'
                : 'text-gray-500'
          }`}
        >
          {stat.trend === 'up' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
          ) : stat.trend === 'down' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          )}
          <span className="ml-1 text-sm font-medium">
            {stat.change > 0 ? '+' : ''}{stat.change}%
          </span>
        </div>
        <span className="text-xs text-gray-500 ml-2">depuis le mois dernier</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
