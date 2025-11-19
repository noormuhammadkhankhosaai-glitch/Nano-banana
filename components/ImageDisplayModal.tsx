
import React from 'react';
import { XIcon, DownloadIcon } from './Icon';

interface ImageDisplayModalProps {
  imageUrl: string;
  prompt: string;
  onClose: () => void;
}

export const ImageDisplayModal: React.FC<ImageDisplayModalProps> = ({ imageUrl, prompt, onClose }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `nano-banana-creation-${Date.now()}.png`; // Suggest a filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75 backdrop-blur-sm"
      onClick={onClose} // Close modal when clicking outside
    >
      <div 
        className="relative bg-white p-4 sm:p-6 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-all z-10"
          aria-label="Close"
        >
          <XIcon className="w-5 h-5" />
        </button>

        <div className="flex-grow overflow-y-auto custom-scrollbar">
          <img 
            src={imageUrl} 
            alt={prompt} 
            className="w-full h-auto object-contain rounded-lg border border-gray-200" 
          />
          <p className="mt-4 text-sm sm:text-base text-gray-800 font-medium">{prompt}</p>
        </div>
        
        <div className="mt-4 border-t border-gray-100 pt-4 flex justify-center">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2.5 px-6 rounded-full shadow-md hover:bg-indigo-700 transition-all duration-300"
          >
            <DownloadIcon className="w-5 h-5" />
            Download Image
          </button>
        </div>
      </div>
    </div>
  );
};
