
import React from 'react';
import type { Agent } from '../types';

interface AgentCardProps {
  agent: Agent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const Icon = agent.icon;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex flex-col h-full transform hover:scale-105 transition-transform duration-300">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-indigo-600/20 rounded-lg mr-4">
            <Icon className="w-8 h-8 text-indigo-400" />
        </div>
        <h3 className="text-xl font-bold text-white">{agent.role}</h3>
      </div>
      <p className="text-gray-400 mb-2 flex-grow">
        <span className="font-semibold text-gray-300">Cilj: </span>{agent.goal}
      </p>
      <p className="text-sm text-gray-500 italic flex-grow">
        {agent.backstory}
      </p>
    </div>
  );
};

export default AgentCard;
