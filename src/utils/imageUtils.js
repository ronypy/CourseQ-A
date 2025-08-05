// Utility functions for handling images

export const testImageUrl = (url) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

export const getWorkingImageUrl = async (url) => {
  // First try the original URL
  const isOriginalWorking = await testImageUrl(url);
  if (isOriginalWorking) {
    return url;
  }

  // If original doesn't work, try to use a proxy or alternative
  // For now, we'll return a placeholder
  return 'https://via.placeholder.com/400x300/f8f9fa/6c757d?text=Image+Not+Available';
};

export const getImageErrorMessage = (url) => {
  if (!url) return '';
  
  // Check if it's a common image service that should work
  const workingServices = [
    'picsum.photos',
    'via.placeholder.com',
    'source.unsplash.com',
    'images.unsplash.com'
  ];
  
  const isKnownService = workingServices.some(service => url.includes(service));
  
  if (isKnownService) {
    return 'This image service should work. Please try again or use a different image.';
  }
  
  return 'This image URL may be restricted due to CORS policy. Try using one of the example images above.';
}; 