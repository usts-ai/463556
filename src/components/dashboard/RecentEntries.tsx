import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DataEntry } from '../../data/mockData';

interface RecentEntriesProps {
  entries: DataEntry[];
  delay?: number;
}

const RecentEntries: React.FC<RecentEntriesProps> = ({ entries, delay = 0 }) => {
  const [filters, setFilters] = useState({
    status: 'all',
    language: 'all',
    category: 'all'
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  
  // Obtenir toutes les catégories uniques
  const categories = ['all', ...Array.from(new Set(entries.map(entry => entry.category)))];
  
  // Filtrer les entrées
  const filteredEntries = entries.filter(entry => {
    const matchesStatus = filters.status === 'all' || entry.status === filters.status;
    const matchesLanguage = filters.language === 'all' || entry.language === filters.language;
    const matchesCategory = filters.category === 'all' || entry.category === filters.category;
    const matchesSearch = searchTerm === '' || 
      entry.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      entry.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesLanguage && matchesCategory && matchesSearch;
  });
  
  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'published': 
        return (
          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            Publié
          </span>
        );
      case 'draft': 
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
            Brouillon
          </span>
        );
      case 'archived': 
        return (
          <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
            Archivé
          </span>
        );
      default:
        return null;
    }
  };
  
  const getLanguageBadge = (language: string) => {
    switch(language) {
      case 'fr': 
        return (
          <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium flex items-center">
            <span className="w-3 h-3 rounded-full bg-blue-600 mr-1"></span>
            FR
          </span>
        );
      case 'en': 
        return (
          <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium flex items-center">
            <span className="w-3 h-3 rounded-full bg-purple-600 mr-1"></span>
            EN
          </span>
        );
      default:
        return null;
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
    >
      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4 md:mb-0">Contenu récent</h3>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                className="bg-gray-50 border border-gray-200 rounded-lg py-2 pl-10 pr-4 block w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <motion.button 
              className="flex items-center justify-center px-4 py-2 bg-[#002D62] text-white rounded-lg text-sm font-medium hover:bg-[#001f45] transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Ajouter
            </motion.button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">Statut:</span>
            <select 
              className="bg-gray-50 border border-gray-200 rounded-lg py-1 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#00AEEF]"
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="all">Tous</option>
              <option value="published">Publié</option>
              <option value="draft">Brouillon</option>
              <option value="archived">Archivé</option>
            </select>
          </div>
          
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">Langue:</span>
            <select 
              className="bg-gray-50 border border-gray-200 rounded-lg py-1 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#00AEEF]"
              value={filters.language}
              onChange={(e) => setFilters({...filters, language: e.target.value as 'all' | 'fr' | 'en'})}
            >
              <option value="all">Toutes</option>
              <option value="fr">Français</option>
              <option value="en">Anglais</option>
            </select>
          </div>
          
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">Catégorie:</span>
            <select 
              className="bg-gray-50 border border-gray-200 rounded-lg py-1 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#00AEEF]"
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
            >
              <option value="all">Toutes</option>
              {categories
                .filter(cat => cat !== 'all')
                .map((category, idx) => (
                <option key={idx} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="text-gray-500 text-xs uppercase border-b border-gray-200">
                <th className="font-medium py-3 px-4 text-left">Titre</th>
                <th className="font-medium py-3 px-4 text-left">Catégorie</th>
                <th className="font-medium py-3 px-4 text-left">Auteur</th>
                <th className="font-medium py-3 px-4 text-left">Dernière mise à jour</th>
                <th className="font-medium py-3 px-4 text-left">Statut</th>
                <th className="font-medium py-3 px-4 text-left">Langue</th>
                <th className="font-medium py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.length > 0 ? (
                filteredEntries.map((entry, index) => (
                  <motion.tr 
                    key={entry.id}
                    className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + index * 0.1, duration: 0.3 }}
                    whileHover={{ backgroundColor: 'rgba(0, 45, 98, 0.02)' }}
                  >
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-800">{entry.title}</p>
                        <div className="flex items-center mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-400 mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          <p className="text-gray-500 text-xs">{formatDate(entry.createdAt)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-600 text-sm">{entry.category}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-600 text-sm">{entry.author}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-600 text-sm">{formatDate(entry.updatedAt)}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(entry.status)}
                    </td>
                    <td className="py-3 px-4">
                      {getLanguageBadge(entry.language)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <motion.button 
                          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                        </motion.button>
                        <motion.button 
                          className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500">
                    Aucune donnée correspondant aux filtres.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Affichage de <span className="font-medium">{filteredEntries.length}</span> sur <span className="font-medium">{entries.length}</span> entrées
          </p>
          
          <div className="flex space-x-1">
            <motion.button
              className="px-3 py-1 rounded border border-gray-300 text-gray-600 text-sm disabled:opacity-50"
              whileHover={{ backgroundColor: 'rgba(0, 45, 98, 0.05)' }}
              whileTap={{ scale: 0.95 }}
              disabled={true}
            >
              Précédent
            </motion.button>
            <motion.button
              className="px-3 py-1 rounded bg-[#002D62] text-white text-sm"
              whileHover={{ backgroundColor: '#001f45' }}
              whileTap={{ scale: 0.95 }}
            >
              1
            </motion.button>
            <motion.button
              className="px-3 py-1 rounded border border-gray-300 text-gray-600 text-sm"
              whileHover={{ backgroundColor: 'rgba(0, 45, 98, 0.05)' }}
              whileTap={{ scale: 0.95 }}
            >
              2
            </motion.button>
            <motion.button
              className="px-3 py-1 rounded border border-gray-300 text-gray-600 text-sm disabled:opacity-50"
              whileHover={{ backgroundColor: 'rgba(0, 45, 98, 0.05)' }}
              whileTap={{ scale: 0.95 }}
            >
              Suivant
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RecentEntries;
