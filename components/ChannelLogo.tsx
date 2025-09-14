import React from 'react';
import { Channel } from '../types';

interface ChannelLogoProps {
  channel: Channel;
  onSelect: () => void;
}

const ChannelLogo: React.FC<ChannelLogoProps> = ({ channel, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className="aspect-square flex items-center justify-center bg-gray-800 rounded-2xl p-2 transition-transform duration-200 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-500 text-center"
      aria-label={`Watch ${channel.name}`}
    >
      {/* FIX: The 'logo' property is optional on the Channel type. This change conditionally renders the image if a logo is present, and shows the channel name as a fallback to prevent rendering a broken image. */}
      {channel.logo ? (
        <img
          src={channel.logo}
          alt={`${channel.name} logo`}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      ) : (
        <span className="text-white text-xs font-medium">{channel.name}</span>
      )}
    </button>
  );
};

export default ChannelLogo;
