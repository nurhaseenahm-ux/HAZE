
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  const falKey = process.env.FAL_KEY;

  if (!supabaseUrl || !supabaseAnonKey || !falKey) {
    return res.status(500).json({
      error: "Server configuration is incomplete."
    });
  }

  try {
    // 1. Verify the signed-in user
    const authHeader = req.headers.authorization || "";
    const accessToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";

    if (!accessToken) {
      return res.status(401).json({
        error: "Authentication required."
      });
    }

    const userResponse = await fetch(
      `${supabaseUrl}/auth/v1/user`,
      {
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!userResponse.ok) {
      return res.status(401).json({
        error: "Invalid or expired session."
      });
    }

    const user = await userResponse.json();

    if (!user?.id) {
      return res.status(401).json({
        error: "Unable to verify user."
      });
    }

    // 2. Validate generation input
    const { prompt, image_size = "square_hd" } = req.body || {};

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 5000
    ) {
      return res.status(400).json({
        error: "Please provide a valid prompt."
      });
    }

    const allowedSizes = [
      "square_hd",
      "square",
      "portrait_4_3",
      "portrait_16_9",
      "landscape_4_3",
      "landscape_16_9"
    ];

    if (!allowedSizes.includes(image_size)) {
      return res.status(400).json({
        error: "Unsupported image size."
      });
    }

    // 3. Generate image through fal.ai
    const falResponse = await fetch(
      "https://fal.run/blackforestlabs/flux-3/klein/text-to-image",
      {
        method: "POST",
        headers: {
          Authorization: `Key ${falKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          image_size,
          num_images: 1,
          enable_safety_checker: true,
          output_format: "png"
        }),
        signal: AbortSignal.timeout(180000)
      }
    );

    if (!falResponse.ok) {
      const errorText = await falResponse.text();
      console.error("fal.ai error:", errorText);

      return res.status(502).json({
        error: "Image generation provider failed."
      });
    }

    const result = await falResponse.json();
    const imageUrl = result?.images?.[0]?.url;

    if (!imageUrl) {
      return res.status(502).json({
        error: "No image was returned by the provider."
      });
    }

    // 4. Download generated image on the server
    const imageResponse = await fetch(imageUrl);

    if (!imageResponse.ok) {
      return res.status(502).json({
        error: "Unable to retrieve generated image."
      });
    }

    const imageBuffer = Buffer.from(
      await imageResponse.arrayBuffer()
    );

    const contentType =
      imageResponse.headers.get("content-type") || "image/png";

    if (!contentType.startsWith("image/")) {
      return res.status(502).json({
        error: "Provider returned an invalid image."
      });
    }

    // 5. Return image data to the authenticated frontend
    return res.status(200).json({
      success: true,
      model: "flux-3-klein",
      imageBase64: imageBuffer.toString("base64"),
      mimeType: contentType,
      userId: user.id
    });

  } catch (error) {
    console.error("FLUX.3 Klein error:", error);

    return res.status(500).json({
      error: error.name === "TimeoutError"
        ? "Image generation timed out. Please try again."
        : "Image generation failed. Please try again."
    });
  }
}
