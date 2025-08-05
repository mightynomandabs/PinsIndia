import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface EnhancedUploadProps {
  onImageUpload: (file: File) => void;
  isNewUser?: boolean;
  onSeeExamples?: () => void;
}

export const EnhancedUpload = ({ onImageUpload, isNewUser, onSeeExamples }: EnhancedUploadProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setSelectedImage(URL.createObjectURL(file));
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI analysis
    setTimeout(() => {
      setAiAnalysis('Detected: Summer dress, floral pattern, casual style');
    }, 1000);

    // Simulate processing
    setTimeout(() => {
      setUploadProgress(100);
      setIsUploading(false);
      onImageUpload(file);
      clearInterval(interval);
    }, 2000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Enhanced Upload Section */}
      <div className="text-center space-y-4">
        <div className="flex justify-center mb-6">
          <img 
            src="/pins-logo.svg" 
            alt="Pins - Fashion Discovery App Logo" 
            className="w-16 h-16 object-contain animate-fade-in"
            style={{
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))'
            }}
          />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Discover Your Style</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Start exploring fashion or build your digital closet
        </p>
      </div>

      {/* Upload Card */}
      <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-sm">
        <div className="space-y-4">
          {/* Image Preview */}
          {selectedImage && (
            <div className="relative">
              <img 
                src={selectedImage} 
                alt="Selected image" 
                className="w-full h-48 object-cover rounded-lg"
              />
              {aiAnalysis && (
                <div className="absolute bottom-2 left-2 right-2 bg-black/70 text-white p-2 rounded text-sm">
                  {aiAnalysis}
                </div>
              )}
            </div>
          )}

          {/* Drag & Drop Zone */}
          {!selectedImage && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-red-400 transition-colors duration-200">
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Upload a Photo</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    JPG, PNG up to 5MB supported
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Finding similar items...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              variant="hero" 
              className="w-full h-12 text-lg font-medium bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
              onClick={() => document.getElementById('file-upload')?.click()}
              disabled={isUploading}
            >
              {isUploading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                'Choose Photo'
              )}
            </Button>
            
            {isNewUser && onSeeExamples && (
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onSeeExamples}
              >
                See Examples
              </Button>
            )}
          </div>

          {/* Hidden file input */}
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleFileUpload(file);
              }
            }}
          />
        </div>
      </Card>

      {/* New User Guidance */}
      {isNewUser && (
        <Card className="p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-foreground">New to Pins?</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Upload any clothing item and we'll find similar styles from top brands
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}; 