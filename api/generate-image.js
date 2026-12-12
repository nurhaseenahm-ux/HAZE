
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const authHeader = req.headers.authorization || "";
  const accessToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : "";

  if (!accessToken) {
    return res.status(401).json({
      error: "Please log in to HAZE first."
    });
  }

  const prompt = req.body?.prompt;
  const selectedModel = req.body?.model || "flux-schnell";

  if (
    typeof prompt !== "string" ||
    !prompt.trim() ||
    prompt.length > 2048
  ) {
    return res.status(400).json({
      error: "Please enter a prompt (maximum 2048 characters)."
    });
  }

  // Only allow verified models
  const FREE_IMAGE_MODELS = {
    "flux-schnell":
      "@cf/black-forest-labs/flux-1-schnell"
  };

  const modelId = FREE_IMAGE_MODELS[selectedModel];

  if (!modelId) {
    return res.status(400).json({
      error: "Selected AI model is unavailable."
    });
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  const supabaseUrl =
    "https://pwcddnwjdxsrtijgzwgm.supabase.co";

  if (!accountId || !apiToken || !supabaseKey) {
    return res.status(500).json({
      error: "AI service configuration is missing."
    });
  }

  try {
    const authResponse = await fetch(
      `${supabaseUrl}/auth/v1/user`,
      {
        headers: {
          "apikey": supabaseKey,
          "Authorization": `Bearer ${accessToken}`
        }
      }
    );

    if (!authResponse.ok) {
      return res.status(401).json({
        error: "Your HAZE login session is invalid."
      });
    }

    const user = await authResponse.json();

    if (!user?.id) {
      return res.status(401).json({
        error: "Unable to verify your HAZE account."
      });
    }

    const aiResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${modelId}`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          steps: 4
        })
      }
    );

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();

      console.error(
        "Cloudflare error:",
        aiResponse.status,
        errorText
      );

      return res.status(502).json({
        error: "Image generation service failed."
      });
    }

    const contentType =
      aiResponse.headers.get("content-type") || "";

    let imageBase64;

    if (contentType.includes("application/json")) {
      const aiData = await aiResponse.json();
      imageBase64 = aiData?.result?.image;

      if (!imageBase64) {
        return res.status(502).json({
          error: "Cloudflare did not return an image."
        });
      }
    } else {
      const imageBuffer = Buffer.from(
        await aiResponse.arrayBuffer()
      );

      imageBase64 = imageBuffer.toString("base64");
    }

    return res.status(200).json({
      image: `data:image/jpeg;base64,${imageBase64}`,
      model: selectedModel
    });

  } catch (error) {
    console.error("Image generation error:", error);

    return res.status(500).json({
      error: "Unable to generate image. Please try again."
    });
  }
};
