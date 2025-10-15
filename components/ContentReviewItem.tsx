
import React from 'react';
import type { ContentPiece } from '../types';
import { PLATFORM_COMPLIANCE_DATA } from '../constants';
import { TaskStatus } from '../types';

interface ContentReviewItemProps {
  item: ContentPiece;
  onApprove: (id: number) => void;
}

const ContentReviewItem: React.FC<ContentReviewItemProps> = ({ item, onApprove }) => {
  const platformInfo = PLATFORM_COMPLIANCE_DATA.find(p => p.name === item.platform);
  const Icon = platformInfo?.icon;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-4 flex flex-col md:flex-row items-start gap-6">
      <div className="flex-shrink-0 flex flex-col items-center w-full md:w-24">
        {Icon && (
          <div className="p-3 bg-gray-700 rounded-lg">
            <Icon className="w-10 h-10 text-gray-300" />
          </div>
        )}
        <span className="mt-2 text-sm font-semibold text-gray-400">{item.platform}</span>
      </div>
      <div className="flex-grow">
        <h4 className="text-lg font-bold text-white">{item.title}</h4>
        <p className="text-gray-400 mt-2 whitespace-pre-wrap">{item.content}</p>
      </div>
      <div className="flex-shrink-0 flex flex-col items-center gap-2 w-full md:w-auto mt-4 md:mt-0">
        {item.status === TaskStatus.REVIEW && (
             <button
                onClick={() => onApprove(item.id)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Odobri
            </button>
        )}
        {item.status === TaskStatus.APPROVED && (
            <div className="w-full bg-gray-600 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 cursor-not-allowed">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V4zm2 2a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1V7a1 1 0 00-1-1H7z" />
               </svg>
                Odobreno
            </div>
        )}
      </div>
    </div>
  );
};

export default ContentReviewItem;
