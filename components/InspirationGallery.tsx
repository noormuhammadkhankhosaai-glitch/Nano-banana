import React from 'react';

const sampleImages = [
  {
    src: 'https://images.unsplash.com/photo-1585252382525-2c09b1d9426f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    prompt: 'A king in ornate golden armor on a throne, cinematic lighting.',
  },
  {
    src: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    prompt: 'A cat dressed as a wizard, holding a glowing staff, fantasy art.',
  },
  {
    src: 'https://images.unsplash.com/photo-1635805737497-96a551855a8a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    prompt: 'A 3D render of a superhero in a dynamic pose.',
  },
  {
    src: 'https://images.unsplash.com/photo-1603349206295-dde20617cb7a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    prompt: 'An astronaut floating in space with a nebula in the background, digital art.',
  },
];

export const InspirationGallery: React.FC = () => (
  <section className="mt-8 md:mt-12">
    <div className="text-center mb-6 md:mb-8">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Inspiration Gallery</h2>
      <p className="mt-2 text-base text-gray-600">See what's possible with Nano Banana.</p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {sampleImages.map((image, index) => (
        <div key={index} className="relative group bg-gray-200 rounded-lg overflow-hidden shadow-lg aspect-square">
          <img src={image.src} alt={image.prompt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
            <p className="text-white text-xs font-medium">{image.prompt}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);