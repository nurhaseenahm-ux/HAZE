
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const prompt = req.body?.prompt;

  if (
    typeof prompt !== "string" ||
    !prompt.trim() ||
    prompt.length > 2048
  ) {
    return res.status(400).json({
      error: "Please enter a prompt (maximum 2048 characters)."
    });
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    return res.status(500).json({
      error: "Cloudflare environment variables are missing."
    });
  }

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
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

    const data = await response.json();

    if (!response.ok || !data.success || !data.result?.image) {
      console.error("Cloudflare AI error:", data.errors);

      return res.status(502).json({
        error: "Image generation failed. Please try again."
      });
    }

    return res.status(200).json({
      image: `data:image/jpeg;base64,${data.result.image}`
    });

  } catch (error) {
    console.error("Image API error:", error);

    return res.status(500).json({
      error: "Unable to connect to the image service."
    });
  }
};
