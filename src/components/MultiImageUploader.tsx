import React, { useCallback, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Plus, Image as ImageIcon, ZoomIn } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '@/lib/utils';

interface MultiImageUploaderProps {
  onImagesChange: (images: string[]) => void;
  images: string[];
  label: string;
  maxFiles?: number;
  onImageClick: (url: string) => void;
}

const MultiImageUploader: React.FC<MultiImageUploaderProps> = ({
  onImagesChange,
  images,
  label,
  maxFiles = 10,
  onImageClick,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const newImage = reader.result as string;
      onImagesChange([...images, newImage]);
    };
    reader.readAsDataURL(file);
  }, [images, onImagesChange]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.slice(0, maxFiles - images.length).forEach(handleFile);
  }, [handleFile, images.length, maxFiles]);

  const handlePaste = useCallback((event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;
    
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file && images.length < maxFiles) {
          handleFile(file);
          break; // Only handle one image from paste to avoid spamming
        }
      }
    }
  }, [handleFile, images.length, maxFiles]);

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [handlePaste]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: true,
    noClick: images.length > 0, // Don't trigger click on root when images exist
  });

  const handleRemoveImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const handleAddButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).slice(0, maxFiles - images.length).forEach(handleFile);
      event.target.value = ''; // Reset input
    }
  };

  const canAddMore = images.length < maxFiles;

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">{label}</p>
      </div>

      <div className="flex flex-wrap gap-3 mt-1">
        {canAddMore && (
          <div
            className={cn(
              "w-20 h-20 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer",
              "transition-colors duration-200",
              isDragActive
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            )}
            onClick={handleAddButtonClick}
          >
            <input
              ref={fileInputRef}
              onChange={handleFileInputChange}
              className="hidden"
              type="file"
              multiple
              accept="image/*"
            />
            <Plus className="w-6 h-6 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground text-center px-1">add garments</span>
          </div>
        )}
        {images.map((image, index) => (
          <div
            key={index}
            className="relative group rounded-lg overflow-hidden shadow-sm border border-border"
          >
            <img
              src={image}
              alt={`Garment ${index + 1}`}
              className="w-20 h-20 object-cover"
            />
            <button
              onClick={() => onImageClick(image)}
              className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            >
              <ZoomIn className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveImage(index);
              }}
              className="absolute top-0 right-0 m-1 w-5 h-5 rounded-full bg-background/80 text-foreground
                       opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center
                       hover:bg-background"
              aria-label="Remove image"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiImageUploader;