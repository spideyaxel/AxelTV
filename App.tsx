
import React, { useState, useMemo } from 'react';
import { Channel } from './types';
import { CHANNELS } from './constants';
import VideoPlayer from './components/VideoPlayer';
import ChannelList from './components/ChannelList';
import Header from './components/Header';
import ReplayView from './components/ReplayView';
import { useFavorites } from './hooks/useFavorites';

type Tab = 'live' | 'favorites' | 'replay';

const App: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('live');
  const [searchQuery, setSearchQuery] = useState('');
  const { favorites, toggleFavorite } = useFavorites();

  const favoriteChannels = useMemo(() => {
    const favoriteSet = new Set(favorites);
    return CHANNELS.filter(channel => favoriteSet.has(channel.id));
  }, [favorites]);

  const filteredLiveChannels = useMemo(() => {
    if (!searchQuery) return CHANNELS;
    return CHANNELS.filter(channel => 
      channel.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredFavoriteChannels = useMemo(() => {
    const baseList = favoriteChannels;
    if (!searchQuery) return baseList;
    return baseList.filter(channel => 
      channel.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, favoriteChannels]);

  const handleTabChange = (tab: Tab) => {
    setSearchQuery(''); // Reset search on tab change
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'live':
        return (
          <ChannelList
            channels={filteredLiveChannels}
            onSelectChannel={setSelectedChannel}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            searchQuery={searchQuery}
          />
        );
      case 'favorites':
        return (
          <ChannelList
            channels={filteredFavoriteChannels}
            onSelectChannel={setSelectedChannel}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            searchQuery={searchQuery}
          />
        );
      case 'replay':
        return <ReplayView />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {selectedChannel ? (
        <VideoPlayer
          channel={selectedChannel}
          onClose={() => setSelectedChannel(null)}
        />
      ) : (
        <>
          <Header
            activeTab={activeTab}
            setActiveTab={handleTabChange}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <main className="flex-1 overflow-y-auto">
            {renderContent()}
          </main>
        </>
      )}
    </div>
  );
};

export default App;
