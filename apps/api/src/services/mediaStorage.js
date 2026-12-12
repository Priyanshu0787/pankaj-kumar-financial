const crypto = require("node:crypto");

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp"
]);

const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB

function hasCloudinaryConfig() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_CLOUD_NAME.trim() &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_KEY.trim() &&
      process.env.CLOUDINARY_API_SECRET &&
      process.env.CLOUDINARY_API_SECRET.trim()
  );
}

function validateImagePayload({ mimeType, base64Data }) {
  if (!mimeType || !ALLOWED_MIME_TYPES.has(String(mimeType).toLowerCase())) {
    return {
      valid: false,
      error: "Only JPEG, PNG, or WebP images are allowed for trophy/certificate gallery items."
    };
  }
  if (!base64Data || typeof base64Data !== "string") {
    return { valid: false, error: "Image data is required." };
  }

  const cleaned = base64Data.includes(",") ? base64Data.split(",").pop() : base64Data;
  const buffer = Buffer.from(cleaned, "base64");
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: "Image must be non-empty and at most 3 MB."
    };
  }

  return { valid: true, buffer, cleanedBase64: cleaned };
}

async function uploadAchievementImage({ mimeType, base64Data, folder = "pkfs/achievements" }) {
  const check = validateImagePayload({ mimeType, base64Data });
  if (!check.valid) {
    return { uploaded: false, statusCode: 400, error: check.error };
  }

  if (!hasCloudinaryConfig()) {
    return {
      uploaded: false,
      statusCode: 503,
      error:
        "Cloud media storage is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env."
    };
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET.trim();
  const timestamp = Math.floor(Date.now() / 1000);

  const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signatureBase).digest("hex");

  const dataUri = `data:${mimeType};base64,${check.cleanedBase64}`;
  const form = new URLSearchParams();
  form.set("file", dataUri);
  form.set("api_key", apiKey);
  form.set("timestamp", String(timestamp));
  form.set("folder", folder);
  form.set("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`;
  const response = await fetch(endpoint, {
    method: "POST",
    body: form
  });

  const payload = await response.json();
  if (!response.ok || !payload.secure_url) {
    return {
      uploaded: false,
      statusCode: 502,
      error: payload.error?.message || "Cloudinary upload failed."
    };
  }

  return {
    uploaded: true,
    statusCode: 201,
    mediaUrl: payload.secure_url,
    mediaPublicId: payload.public_id || ""
  };
}

module.exports = {
  hasCloudinaryConfig,
  validateImagePayload,
  uploadAchievementImage
};