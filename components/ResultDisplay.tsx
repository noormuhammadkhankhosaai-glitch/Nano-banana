
import React from 'react';

const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
    <p className="mt-4 text-gray-500">Stylizing your image...</p>
  </div>
);

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImages: string[];
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, generatedImages }) => {
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full p-4 bg-red-50 border border-red-200 rounded-lg text-center min-h-[100px]">
        <div>
            <p className="font-semibold text-red-700">An Error Occurred</p>
            <p className="text-sm text-red-600 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (generatedImages.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-4 h-full">
      {generatedImages.map((imageSrc, index) => (
        <div key={index} className="relative group w-full h-full bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
          <img src={imageSrc} alt={`Generated image ${index + 1}`} className="object-contain w-full h-full" />
          <a
            href={imageSrc}
            download={`stylized-image-${index + 1}.png`}
            className="absolute bottom-4 right-4 bg-indigo-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-indigo-500 shadow-lg"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
          </a>
        </div>
      ))}
    </div>
  );
};
