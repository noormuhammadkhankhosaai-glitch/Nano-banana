import React, { useEffect, useRef } from 'react';

interface AdsterraAdProps {
  type: 'square' | 'banner';
  className?: string;
}

/**
 * --------------------------------------------------------------------------
 * ADSTERRA CONFIGURATION
 * --------------------------------------------------------------------------
 * 1. Log in to Adsterra.
 * 2. Get the "Direct Link" or "Banner Code" for your website.
 * 3. Find the 'key' value inside the code they give you (e.g., 'a1b2c3d4...').
 * 4. Paste those keys below inside the quotes.
 * --------------------------------------------------------------------------
 */

// REPLACE THESE VALUES WITH YOUR ACTUAL ADSTERRA KEYS
const SQUARE_AD_KEY = "PASTE_YOUR_300x250_KEY_HERE"; 
const BANNER_AD_KEY = "PASTE_YOUR_728x90_KEY_HERE";

export const AdsterraAd: React.FC<AdsterraAdProps> = ({ type, className = '' }) => {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = bannerRef.current;
    if (!container) return;

    // 1. Determine which key to use based on the requested type
    const adKey = type === 'square' ? SQUARE_AD_KEY : BANNER_AD_KEY;

    // If the user hasn't pasted a key yet, do nothing (keeps the placeholder)
    if (adKey.includes('PASTE_YOUR')) return;

    // 2. Clear any existing ads in this container (prevents duplicates)
    container.innerHTML = '';

    // 3. Create the configuration script options
    // Adsterra code usually looks like: atOptions = { 'key': ..., 'format': ... }
    const confScript = document.createElement('script');
    confScript.type = 'text/javascript';
    confScript.innerHTML = `
        atOptions = {
            'key' : '${adKey}',
            'format' : 'iframe',
            'height' : ${type === 'square' ? 250 : 90},
            'width' : ${type === 'square' ? 300 : 728},
            'params' : {}
        };
    `;

    // 4. Create the script that fetches the ad
    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.src = `//www.highperformanceformat.com/${adKey}/invoke.js`;

    // 5. Append them to the div
    try {
        container.appendChild(confScript);
        container.appendChild(invokeScript);
    } catch (e) {
        console.error("Adsterra Error:", e);
    }

  }, [type]);

  // Dimensions based on type
  const dimensions = type === 'square' 
    ? 'w-[300px] h-[250px] max-w-full' // Added max-w-full for responsiveness
    : 'w-full h-[90px] max-w-[728px]';

  // Check if keys are configured to toggle the visual placeholder
  const isConfigured = (type === 'square' && !SQUARE_AD_KEY.includes('PASTE')) || 
                       (type === 'banner' && !BANNER_AD_KEY.includes('PASTE'));

  return (
    <div className={`flex flex-col items-center justify-center my-4 ${className}`}>
      <span className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Sponsored</span>
      
      <div 
        ref={bannerRef} 
        className={`${dimensions} flex items-center justify-center overflow-hidden relative ${!isConfigured ? 'bg-gray-100 border border-gray-300 border-dashed rounded-lg' : ''}`}
      >
        {/* Only show this text if the user hasn't pasted keys yet */}
        {!isConfigured && (
            <div className="text-center p-4">
                <p className="text-gray-500 font-medium text-sm">Adsterra {type === 'square' ? '300x250' : '728x90'}</p>
                <p className="text-gray-400 text-xs mt-1">Open <code>AdsterraAd.tsx</code> <br/>and paste your Key.</p>
            </div>
        )}
      </div>
    </div>
  );
};