import { useImageStore } from "../hooks/useImageStore";

export const generateImage = async (
  garmentImageUrl: string,
  userImageUrl: string
) => {
  const { setIsLoading, setResultImageUrl, setError } = useImageStore.getState();
  setIsLoading(true);
  setError(null);

  try {
    const apiKey = await new Promise<string>((resolve) => {
      chrome.storage.local.get("apiKey", (result) => {
        resolve(result.apiKey);
      });
    });

    if (!apiKey) {
      throw new Error("API key not found.");
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-flash-1.5",
        messages: [
          {
            role: "user",
            content: `Take the person from the first image and have them wear the garment from the second image.`,
          },
          {
            role: "user",
            content: `[Image 1](${userImageUrl})`,
          },
          {
            role: "user",
            content: `[Image 2](${garmentImageUrl})`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const imageUrl = data.choices[0].message.content;
    setResultImageUrl(imageUrl);
  } catch (error: any) {
    setError(error.message);
  } finally {
    setIsLoading(false);
  }
};