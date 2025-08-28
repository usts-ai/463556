import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { motion } from 'framer-motion';
import { ChartData } from '../../data/mockData';

// Enregistrer tous les contrôleurs, éléments, échelles, etc.
Chart.register(...registerables);

interface ChartContainerProps {
  title: string;
  chartData: ChartData;
  type: 'line' | 'bar' | 'pie' | 'doughnut';
  height?: number;
  delay?: number;
  className?: string;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ 
  title, 
  chartData, 
  type, 
  height = 250, 
  delay = 0,
  className = ''
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);
  
  useEffect(() => {
    if (chartRef.current) {
      // Détruire le graphique précédent s'il existe
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      
      // Créer un nouveau graphique
      const ctx = chartRef.current.getContext('2d');
      
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type,
          data: chartData,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
                labels: {
                  usePointStyle: true,
                  boxWidth: 8,
                  font: {
                    size: 12
                  }
                }
              },
              tooltip: {
                backgroundColor: 'rgba(0, 45, 98, 0.8)',
                titleFont: {
                  size: 14
                },
                bodyFont: {
                  size: 13
                },
                padding: 10,
                cornerRadius: 6,
                displayColors: true
              }
            },
            scales: type === 'pie' || type === 'doughnut' ? undefined : {
              x: {
                grid: {
                  display: false,
                  drawBorder: false
                }
              },
              y: {
                grid: {
                  color: 'rgba(0, 0, 0, 0.05)',
                  drawBorder: false
                },
                ticks: {
                  padding: 10
                }
              }
            },
            animation: {
              duration: 1000,
              easing: 'easeOutQuart'
            }
          }
        });
      }
    }
    
    // Nettoyer le graphique lors du démontage
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [chartData, type]);

  return (
    <motion.div 
      className={`bg-white rounded-xl shadow-md p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 10px 30px -5px rgba(0, 45, 98, 0.15)',
        transition: { duration: 0.2 }
      }}
    >
      <h3 className="text-lg font-medium text-gray-800 mb-4">{title}</h3>
      <div style={{ height: `${height}px` }}>
        <canvas ref={chartRef} />
      </div>
    </motion.div>
  );
};

export default ChartContainer;
