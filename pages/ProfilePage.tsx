
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogoutIcon, UserCircleIcon } from '../components/Icon';
import { GeneratedImageRecord } from '../types';
import { ImageDisplayModal } from '../components/ImageDisplayModal'; // Import the new modal

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const [selectedImage, setSelectedImage] = useState<GeneratedImageRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <p className="text-lg text-gray-700">Please sign in to view your profile.</p>
      </div>
    );
  }

  const navigateToStylizer = () => {
    window.location.hash = ''; // Navigate back to the main stylizer page
  };

  const handleImageClick = (image: GeneratedImageRecord) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="relative text-center p-4 md:p-8 border-b border-gray-200">
        <div className="absolute top-4 right-4 flex items-center gap-2 sm:gap-4">
          <button
            onClick={navigateToStylizer}
            className="flex items-center justify-center gap-1 sm:gap-2 bg-white border border-gray-200 text-gray-700 font-semibold py-2 px-3 sm:px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-all duration-300"
            aria-label="Back to Stylizer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            <span className="hidden md:inline">Back</span>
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
          Profile
        </h1>
        <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Your creative journey with Nano Banana.
        </p>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-4xl sm:text-5xl font-bold ring-4 ring-indigo-100 shadow-lg">
              {user.username ? user.username.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{user.username || 'No Username'}</h2>
              <p className="text-gray-600 text-base sm:text-lg">{user.email}</p>
              <p className="text-gray-500 text-sm mt-2">
                Member since {new Date(user.generatedImages[0]?.timestamp || new Date()).toLocaleDateString()}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center">Your Creations</h3>
          {user.generatedImages && user.generatedImages.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {user.generatedImages
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) // Sort by newest
                .map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => handleImageClick(image)}
                    className="relative group bg-gray-100 rounded-lg overflow-hidden shadow-md aspect-square border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
                    aria-label={`View image: ${image.prompt}`}
                  >
                    <img src={image.url} alt={image.prompt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <p className="text-white text-xs font-medium line-clamp-2">{image.prompt}</p>
                    </div>
                  </button>
                ))}
            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 text-center text-gray-600">
              <UserCircleIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">You haven't generated any images yet!</p>
              <p className="text-sm mt-2">Start creating your masterpieces on the <button onClick={navigateToStylizer} className="text-indigo-600 hover:underline">main page</button>.</p>
            </div>
          )}
        </section>
      </main>

      {isModalOpen && selectedImage && (
        <ImageDisplayModal 
          imageUrl={selectedImage.url}
          prompt={selectedImage.prompt}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}