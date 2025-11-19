
import React, { useCallback, useRef } from 'react';
import type { UploadedImageData } from '../types';
import { PlusIcon, XIcon } from './Icon';

interface ImageUploaderProps {
  onImageUpload: (imageData: UploadedImageData) => void;
  onImageRemove: () => void;
  originalImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onImageRemove, originalImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File | null) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const base64 = dataUrl.split(',')[1];

        // Create an Image object to get natural dimensions
        const img = new Image();
        img.onload = () => {
          onImageUpload({
            url: URL.createObjectURL(file),
            base64,
            mimeType: file.type,
            width: img.naturalWidth,
            height: img.naturalHeight,
          });
          URL.revokeObjectURL(img.src); // Clean up the temporary URL
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    } else if (file) {
      alert('Please upload a valid JPG or PNG image.');
    }
  }, [onImageUpload]);

  const onUploaderClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    onImageRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="relative shrink-0">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg, image/png"
        className="hidden"
        onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
      />
      <button
        type="button"
        onClick={onUploaderClick}
        className="w-12 h-12 rounded-full border border-gray-300 hover:border-indigo-500 bg-white flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-indigo-500 shadow-sm"
        aria-label={originalImage ? "Change image" : "Upload image"}
      >
        {originalImage ? (
          <img src={originalImage} alt="Uploaded preview" className="object-cover w-full h-full rounded-full" />
        ) : (
          <PlusIcon className="w-6 h-6 text-gray-400" />
        )}
      </button>
      {originalImage && (
        <button
          type="button"
          onClick={handleRemoveClick}
          className="absolute -top-1 -right-1 w-5 h-5 bg-white hover:bg-red-50 rounded-full flex items-center justify-center transition-all duration-200 text-gray-500 hover:text-red-600 shadow-md border border-gray-200"
          aria-label="Remove image"
        >
          <XIcon className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};