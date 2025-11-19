
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { ResultDisplay } from '../components/ResultDisplay';
import { SparklesIcon, LogoutIcon, UserCircleIcon } from '../components/Icon'; // Import UserCircleIcon
import { generateOrEditImage } from '../services/geminiService';
import type { UploadedImageData } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { InspirationGallery } from '../components/InspirationGallery';
import { AdminPanel } from '../components/AdminPanel';
import { AdsterraAd } from '../components/AdsterraAd';

const COOLDOWN_SECONDS = 10;

export default function StylizerPage() {
  const [uploadedImage, setUploadedImage] = useState<UploadedImageData | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0); // Cooldown in seconds
  // Fix: In browser environments, setTimeout returns a number, not NodeJS.Timeout.
  const cooldownRef = useRef<number | null>(null);

  const { user, signOut, isAdmin, saveGeneratedImage } = useAuth(); // Destructure saveGeneratedImage

  // If user is admin, show admin panel instead of stylizer
  if (isAdmin) {
      return <AdminPanel />;
  }

  // Cooldown timer effect
  useEffect(() => {
    if (cooldown > 0) {
      cooldownRef.current = setTimeout(() => {
        setCooldown(prev => prev - 1);
      }, 1000);
    } else if (cooldownRef.current) {
      clearTimeout(cooldownRef.current);
      cooldownRef.current = null;
    }
    return () => {
      if (cooldownRef.current) {
        clearTimeout(cooldownRef.current);
      }
    };
  }, [cooldown]);

  const handleImageUpload = useCallback((imageData: UploadedImageData) => {
    if (uploadedImage?.url) {
      URL.revokeObjectURL(uploadedImage.url);
    }
    setUploadedImage(imageData);
  }, [uploadedImage]);
  
  const handleImageRemove = useCallback(() => {
    if (uploadedImage?.url) {
        URL.revokeObjectURL(uploadedImage.url);
    }
    setUploadedImage(null);
  }, [uploadedImage]);

  const handleGenerateClick = async () => {
    if (!prompt) {
      setError('Please enter a prompt to generate an image.');
      return;
    }
    
    if (cooldown > 0) {
      setError(`Please wait ${cooldown} seconds before generating again.`);
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const images = await generateOrEditImage(uploadedImage, prompt);
      setGeneratedImages(images);
      setCooldown(COOLDOWN_SECONDS); // Start cooldown after successful generation
      
      // Save the generated image(s) to the user's profile
      images.forEach(imageUrl => {
        saveGeneratedImage(imageUrl, prompt);
      });

    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Only show the result container if we have something to show (loading, error, or images)
  const showResultContainer = isLoading || error || generatedImages.length > 0;

  const navigateToProfile = () => {
    window.location.hash = 'profile'; // Navigate to the profile page
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <main className="container mx-auto p-4 md:p-8">
        
        <header className="relative text-center mb-8 md:mb-12">
            <div className="absolute top-0 right-0 flex items-center gap-2 sm:gap-4">
                <span className="text-sm text-gray-600 hidden sm:inline">Hello, <span className="font-semibold text-indigo-600">{user?.username || user?.email}</span></span>
                <button
                    onClick={navigateToProfile}
                    className="flex items-center justify-center gap-1 sm:gap-2 bg-white border border-gray-200 text-gray-700 font-semibold py-2 px-3 sm:px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-all duration-300"
                    aria-label="View Profile"
                    >
                    <UserCircleIcon className="w-5 h-5" />
                    <span className="hidden md:inline">Profile</span>
                </button>
                 <button
                    onClick={signOut}
                    className="flex items-center justify-center gap-1 sm:gap-2 bg-white border border-gray-200 text-gray-700 font-semibold py-2 px-3 sm:px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-all duration-300"
                    aria-label="Sign out"
                    >
                    <LogoutIcon className="w-5 h-5" />
                    <span className="hidden md:inline">Sign Out</span>
                </button>
            </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Nano Banana
          </h1>
          <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your ideas into works of art with Gemini.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Controls Column */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <ImageUploader 
                  onImageUpload={handleImageUpload}
                  onImageRemove={handleImageRemove}
                  originalImage={uploadedImage?.url || null}
                />
                <div className="flex-1">
                  <label htmlFor="prompt-input" className="block text-sm font-medium text-gray-700 mb-2">
                    {uploadedImage ? 'Describe the transformation' : 'Describe the image to generate'}
                  </label>
                  <textarea
                    id="prompt-input"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={uploadedImage ? "e.g., A cyberpunk warrior..." : "e.g., A cute cat in a wizard hat..."}
                    className="w-full h-28 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-gray-900 placeholder-gray-400 resize-none"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateClick}
                disabled={isLoading || !prompt || cooldown > 0}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <SparklesIcon className="w-5 h-5" />
                {isLoading ? 'Generating...' : cooldown > 0 ? `Wait ${cooldown}s` : 'Generate Image'}
              </button>
            </div>

            {/* Ad Placement: Sidebar Square Ad */}
            <div className="hidden lg:flex justify-center">
               <AdsterraAd type="square" />
            </div>
          </div>

          {/* Result Column */}
          <div className="flex flex-col gap-6">
            {showResultContainer && (
                <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 min-h-[40rem] lg:min-h-0 h-full">
                    <ResultDisplay
                    isLoading={isLoading}
                    error={error}
                    generatedImages={generatedImages}
                    />
                </div>
            )}
             {/* Mobile Ad Placement */}
            <div className="lg:hidden flex justify-center">
               <AdsterraAd type="square" />
            </div>
          </div>
        </div>
        
        {!isLoading && generatedImages.length === 0 && <InspirationGallery />}
        
        {/* Ad Placement: Bottom Horizontal Banner */}
        <div className="mt-8 flex justify-center">
             <AdsterraAd type="banner" />
        </div>

      </main>
    </div>
  );
}