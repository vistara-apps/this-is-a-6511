import React from 'react';

const platforms = [
  { id: 'twitter', name: 'Twitter', icon: '🐦', color: 'bg-blue-500' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'bg-blue-700' },
  { id: 'instagram', name: 'Instagram', icon: '📸', color: 'bg-pink-500' }
];

export default function SocialPlatformSelect({ selectedPlatforms, onSelectionChange, variant = 'multiSelect' }) {
  const handleTogglePlatform = (platformId) => {
    if (selectedPlatforms.includes(platformId)) {
      onSelectionChange(selectedPlatforms.filter(id => id !== platformId));
    } else {
      onSelectionChange([...selectedPlatforms, platformId]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {platforms.map((platform) => {
        const isSelected = selectedPlatforms.includes(platform.id);
        
        return (
          <button
            key={platform.id}
            onClick={() => handleTogglePlatform(platform.id)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg border transition-all ${
              isSelected
                ? 'bg-accent text-white border-accent'
                : 'bg-dark-surface text-dark-primary border-dark-muted/20 hover:border-accent/50'
            }`}
          >
            <span className="text-lg">{platform.icon}</span>
            <span className="font-medium">{platform.name}</span>
          </button>
        );
      })}
    </div>
  );
}