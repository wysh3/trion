import { useImageStore } from '../hooks/useImageStore';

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

  const initialPrompt = "You are an expert virtual tailor. Your job is to take the clothing item from the first image and flawlessly fit it onto the person in the second image. The output must be a photorealistic image of only the person wearing the garment, with a clean background. Do not include any text, logos, or extra elements in the final image.";
  const fullPrompt = prompt ? `${initialPrompt} ${prompt}` : initialPrompt;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://trion-hackathon.ai",
        "X-Title": "Trion Virtual Try-On"
      },
      body: JSON.stringify({
        "model": "google/gemini-2.5-flash-image-preview:free",
        "messages": [
          {
            "role": "user",
            "content": [
              { "type": "text", "text": fullPrompt },
              { "type": "image_url", "image_url": { "url": garmentImageUrl } },
              { "type": "image_url", "image_url": { "url": userImageUrl } }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData?.error?.message || `API request failed: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    let resultUrl = data.choices?.[0]?.message?.content;

    if (typeof resultUrl !== 'string' || !resultUrl.startsWith('http')) {
        const foundImage = JSON.stringify(data).match(/https?:\/\/[^"]+\.(?:png|jpg|jpeg|gif|webp)/);
        resultUrl = foundImage ? foundImage[0] : null;
    }

    if (resultUrl) {
      setResultImageUrl(resultUrl);
      return resultUrl;
    } else {
      throw new Error("No valid image URL found in API response. Check the console for the full response.");
    }

  } catch (error: any) {
    console.error("Error generating image:", error);
    setError(error.message || "An unknown error occurred.");
    return null;
  } finally {
    setIsLoading(false);
  }
};