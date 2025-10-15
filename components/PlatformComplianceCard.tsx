
import React from 'react';
import type { PlatformCompliance } from '../types';

interface PlatformComplianceCardProps {
  platform: PlatformCompliance;
}

const PlatformComplianceCard: React.FC<PlatformComplianceCardProps> = ({ platform }) => {
  const Icon = platform.icon;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-purple-600/20 rounded-lg mr-4">
          <Icon className="w-8 h-8 text-purple-400" />
        </div>
        <h3 className="text-xl font-bold text-white">{platform.name}</h3>
      </div>
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-green-400">✅ Bezbedna Automatizacija</h4>
          <p className="text-sm text-gray-400">{platform.safeAutomation}</p>
        </div>
        <div>
          <h4 className="font-semibold text-red-400">⚠️ Rizična Automatizacija</h4>
          <p className="text-sm text-gray-400">{platform.riskyAutomation}</p>
        </div>
        <div>
          <h4 className="font-semibold text-blue-400">💡 Preporučeni Tok Posla</h4>
          <p className="text-sm text-gray-400">{platform.recommendedWorkflow}</p>
        </div>
      </div>
    </div>
  );
};

export default PlatformComplianceCard;
