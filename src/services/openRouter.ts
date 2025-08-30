import { useImageStore } from '../hooks/useImageStore';

export const generateTryOnImage = async (
  garmentImageUrl: string,
  userImageUrl: string,
  apiKey: string
): Promise<string | null> => {
  const { setIsLoading, setResultImageUrl } = useImageStore.getState();
  setIsLoading(true);
  setResultImageUrl(null); // Clear previous result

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
              {
                "type": "text",
                "text": "You are an expert virtual tailor. Your job is to take the clothing item from the first image and flawlessly fit it onto the person in the second image. The output must be a photorealistic image of only the person wearing the garment, with a clean background. Do not include any text, logos, or extra elements in the final image."
              },
              {
                "type": "image_url",
                "image_url": { "url": garmentImageUrl }
              },
              {
                "type": "image_url",
                "image_url": { "url": userImageUrl }
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const data = await response.json();

    // Note: The exact location of the generated image URL in the response may vary.
    // We are assuming it might be in `choices[0].message.content` or discoverable as a URL string.
    let resultUrl = data.choices?.[0]?.message?.content;

    if (typeof resultUrl !== 'string' || !resultUrl.startsWith('http')) {
        const foundImage = JSON.stringify(data).match(/https?:\/\/[^"]+\.(?:png|jpg|jpeg|gif|webp)/);
        resultUrl = foundImage ? foundImage[0] : null;
    }

    if (resultUrl) {
      setResultImageUrl(resultUrl);
      return resultUrl;
    } else {
      throw new Error("No valid image URL found in API response.");
    }

  } catch (error) {
    console.error("Error generating image:", error);
    alert(`Failed to generate image. Please check your API key and console for details.`);
    setResultImageUrl(null);
    return null;
  } finally {
    setIsLoading(false);
  }
};