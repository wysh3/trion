import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useImageStore } from '../hooks/useImageStore';

const ImageUploader: React.FC = () => {
  const { setUserImageUrl } = useImageStore();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [setUserImageUrl]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`mt-4 p-8 border-2 border-dashed rounded-lg text-center cursor-pointer
      ${isDragActive ? 'border-primary' : 'border-border'}`}
    >
      <input {...getInputProps()} />
      <p className="text-muted-foreground">Drag & drop your photo here, or click to select a file.</p>
    </div>
  );
};

export default ImageUploader;