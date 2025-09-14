
import React, { useMemo } from 'react';
import { Channel } from '../types';
import ChannelItem from './ChannelItem';
import { StarIcon } from './icons/StarIcon';

interface ChannelListProps {
  channels: Channel[];
  favorites: string[];
  onSelectChannel: (channel: Channel) => void;
  onToggleFavorite: (channelId: string) => void;
  searchQuery?: string;
}

const ChannelList: React.FC<ChannelListProps> = ({ channels, favorites, onSelectChannel, onToggleFavorite, searchQuery }) => {

  const groupedChannels = useMemo(() => {
    return channels.reduce((acc, channel) => {
      const groupName = channel.group || 'General';
      if (!acc[groupName]) {
        acc[groupName] = [];
      }
      acc[groupName].push(channel);
      return acc;
    }, {} as Record<string, Channel[]>);
  }, [channels]);

  const sortedGroupNames = useMemo(() => Object.keys(groupedChannels).sort(), [groupedChannels]);
  
  if (channels.length === 0) {
    if (searchQuery) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M11.14 4.59a7 7 0 1 0 7.27 10.13M21.12 21.12 16 16" /></svg>
                <h2 className="text-xl font-semibold">No Results Found</h2>
                <p className="mt-1">No channels match your search for "{searchQuery}".</p>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-500">
            <StarIcon className="w-16 h-16 mb-4 text-gray-600" />
            <h2 className="text-xl font-semibold">No Favorite Channels</h2>
            <p className="mt-1">Click the star next to a channel to add it to your favorites.</p>
        </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
      {sortedGroupNames.map((groupName) => (
        <section key={groupName} className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-200 border-b-2 border-gray-700 pb-2 mb-4">
            {groupName}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
            {groupedChannels[groupName].map((channel) => (
              <ChannelItem
                key={channel.id}
                channel={channel}
                isFavorite={favorites.includes(channel.id)}
                onSelect={() => onSelectChannel(channel)}
                onToggleFavorite={() => onToggleFavorite(channel.id)}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default ChannelList;
