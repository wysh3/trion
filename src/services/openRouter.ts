import { useImageStore } from '../hooks/useImageStore';

/**
 * Helper to fetch an image from a URL and convert it to a base64 data URL.
 * If the URL is already a data URL, it returns it directly.
 */
async function urlToDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) {
    return url;
  }
  // Use the background script to fetch images and bypass CORS
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage({ type: 'fetchImage', url }, (response) => {
      if (response.error) {
        reject(new Error(response.error));
      } else {
        resolve(response.dataUrl);
      }
    });
  });
}

export const generateTryOnImage = async (
  userImageUrl: string,
  apiKey: string,
  prompt?: string,
  garmentImageUrls?: string[]
): Promise<string | null> => {
  const { setResultImageUrl, setError, setIsLoading } = useImageStore.getState();
  setResultImageUrl(null);
  setError(null);
  setIsLoading(true);

  try {
    const userDataUrl = await urlToDataUrl(userImageUrl);
    let messages: any[] = [];

    if (garmentImageUrls && garmentImageUrls.length > 0) {
      // Convert all garment images to data URLs
      const garmentDataUrls = await Promise.all(
        garmentImageUrls.map(url => urlToDataUrl(url))
      );

      // Create a detailed prompt that includes multiple garments
      const garmentCount = garmentDataUrls.length;
      const garmentDescription = garmentCount === 1
        ? "the garment from the first image"
        : `all ${garmentCount} garments from the provided images`;
      
      const detailedPrompt = `Create a professional e-commerce fashion photo. Take ${garmentDescription} and place them on the person from the last image. The final image should be a realistic, full-body shot of the person wearing all the garments combined, with the lighting and shadows adjusted to match a studio environment. If there is an additional prompt, use it to influence the style. Additional prompt: "${prompt || 'None'}"`;

      // Build content array with text and all images
      const content: any[] = [
        { type: "text", text: detailedPrompt },
        ...garmentDataUrls.map(url => ({ type: "image_url", image_url: { url } })),
        { type: "image_url", image_url: { url: userDataUrl } }
      ];

      messages = [
        {
          role: "user",
          content: content,
        },
      ];
    } else {
      // If no garment image, use text-to-image generation with user reference
      const detailedPrompt = `Create a professional e-commerce fashion photo based on the person in the provided image. The final image should be a realistic, full-body shot of the person with the lighting and shadows adjusted to match a studio environment. Use the following description to create the outfit: "${prompt || 'Please create a fashionable outfit'}"`;

      messages = [
        {
          role: "user",
          content: [
            { type: "text", text: detailedPrompt },
            { type: "image_url", image_url: { url: userDataUrl } },
          ],
        },
      ];
    }

    const response = await new Promise<any>((resolve, reject) => {
      chrome.runtime.sendMessage({ type: 'generateTryOn', apiKey, messages }, (response) => {
        if (response.error) {
          reject(new Error(response.error));
        } else {
          resolve(response.data);
        }
      });
    });

    const responseData = response;
    
    // The image is in `choices[0].message.images[0].image_url.url` based on user feedback.
    const imageUrl = responseData.choices?.[0]?.message?.images?.[0]?.image_url?.url;

    if (typeof imageUrl === 'string' && imageUrl.startsWith('data:image')) {
      setResultImageUrl(imageUrl);
      return imageUrl;
    }

    console.error('No image data in OpenRouter response:', JSON.stringify(responseData, null, 2));
    throw new Error('No compatible image data returned from the API.');

  } catch (error: any) {
    console.error("Error generating image:", error);
    setError(error.message || "An unknown error occurred.");
    return null;
  } finally {
    setIsLoading(false);
  }
};