import React from 'react';
import { Channel } from '../types';
import ChannelLogo from './ChannelLogo';
import { TvIcon } from './icons/TvIcon';

interface ChannelGridProps {
  channels: Channel[];
  onSelectChannel: (channel: Channel) => void;
}

const ChannelGrid: React.FC<ChannelGridProps> = ({ channels, onSelectChannel }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
      <header className="mb-8 flex flex-col items-center text-center">
         <TvIcon className="w-12 h-12 text-red-500 mb-2" />
         <h1 className="text-4xl font-bold tracking-tighter">FreeStream TV</h1>
         <p className="text-gray-400 mt-2">Select a channel to start watching</p>
      </header>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-4 sm:gap-6">
        {channels.map((channel) => (
          <ChannelLogo
            key={channel.id}
            channel={channel}
            onSelect={() => onSelectChannel(channel)}
          />
        ))}
      </div>
    </div>
  );
};

export default ChannelGrid;
