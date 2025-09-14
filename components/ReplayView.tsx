import React from 'react';

const ReplayView: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 p-8">
       <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
      <h2 className="text-2xl font-bold text-gray-300">Feature Coming Soon</h2>
      <p className="mt-2 max-w-md">
        The Replay functionality is currently under development. Check back later to watch your favorite shows on demand!
      </p>
    </div>
  );
};

export default ReplayView;
