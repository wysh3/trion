import { useImageStore } from '../hooks/useImageStore';

/**
 * Helper to fetch an image from a URL and convert it to a base64 data URL.
 * If the URL is already a data URL, it returns it directly.
 */
async function urlToDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) {
    return url;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image from ${url}: ${response.statusText}`);
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export const generateTryOnImage = async (
  garmentImageUrl: string,
  userImageUrl: string,
  apiKey: string,
  prompt?: string
): Promise<string | null> => {
  const { setIsLoading, setResultImageUrl, setError } = useImageStore.getState();
  setIsLoading(true);
  setResultImageUrl(null);
  setError(null);

  try {
    // OpenRouter expects data URLs directly.
    const outfitDataUrl = await urlToDataUrl(garmentImageUrl);
    const userDataUrl = await urlToDataUrl(userImageUrl);

    const detailedPrompt = `Create a professional e-commerce fashion photo. Take the outfit from the first image provided and place it on the person from the second image. The final image should be a realistic, full-body shot of the person wearing the outfit, with the lighting and shadows adjusted to match a studio environment. If there is an additional prompt, use it to influence the style. Additional prompt: "${prompt || 'None'}"`;

    const messages = [
      {
        role: "user",
        content: [
          { type: "text", text: detailedPrompt },
          { type: "image_url", image_url: { url: outfitDataUrl } },
          { type: "image_url", image_url: { url: userDataUrl } },
        ],
      },
    ];

    const apiResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://trion.extension',
        'X-Title': 'Trion Virtual Try-On'
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image-preview:free",
        messages: messages,
      }),
    });

    if (!apiResponse.ok) {
      const errorData = await apiResponse.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || 'Failed to generate image from OpenRouter API.';
      console.error('OpenRouter API Error:', JSON.stringify(errorData, null, 2));
      throw new Error(errorMessage);
    }

    const responseData = await apiResponse.json();
    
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