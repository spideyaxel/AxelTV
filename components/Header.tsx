
import React from 'react';
import { TvIcon } from './icons/TvIcon';
import { SearchIcon } from './icons/SearchIcon';

type Tab = 'live' | 'favorites' | 'replay';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, searchQuery, onSearchChange }) => {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'live', label: 'Live' },
    { id: 'favorites', label: 'Favorites' },
    { id: 'replay', label: 'Replay' },
  ];

  const getTabClass = (tabId: Tab) => {
    const baseClass = "px-4 py-2 font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500";
    if (tabId === activeTab) {
      return `${baseClass} bg-red-600 text-white`;
    }
    return `${baseClass} text-gray-300 hover:bg-gray-700 hover:text-white`;
  };

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40 shadow-md">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <TvIcon className="w-8 h-8 text-red-500" />
            <h1 className="text-2xl font-bold tracking-tighter ml-3">AxelTV</h1>
          </div>

          <div className="flex-1 flex justify-center px-4">
            {(activeTab === 'live' || activeTab === 'favorites') && (
              <div className="relative w-full max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="search"
                  name="search"
                  id="search"
                  className="block w-full bg-gray-700 border border-transparent rounded-md py-2 pl-10 pr-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Search channels..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            )}
          </div>

          <nav className="flex items-center space-x-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={getTabClass(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
