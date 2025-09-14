import React from 'react';
import { Channel } from '../types';
import { StarIcon } from './icons/StarIcon';

interface ChannelItemProps {
  channel: Channel;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

const ChannelItem: React.FC<ChannelItemProps> = ({ channel, isFavorite, onSelect, onToggleFavorite }) => {

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <li
      onClick={onSelect}
      className="flex items-center justify-between p-3 rounded-md cursor-pointer group hover:bg-gray-800 transition-colors duration-200"
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && onSelect()}
      aria-label={`Watch ${channel.name}`}
    >
      <span className="font-medium text-gray-300 group-hover:text-white truncate">
        {channel.name}
      </span>
      <button
        onClick={handleFavoriteClick}
        className="p-2 rounded-full hover:bg-gray-700 transition-colors"
        aria-label={isFavorite ? `Remove ${channel.name} from favorites` : `Add ${channel.name} to favorites`}
      >
        <StarIcon
          className={`w-5 h-5 ${
            isFavorite ? 'text-yellow-400' : 'text-gray-500 group-hover:text-yellow-500'
          }`}
        />
      </button>
    </li>
  );
};

export default ChannelItem;
