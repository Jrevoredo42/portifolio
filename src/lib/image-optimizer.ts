import "server-only";
import sharp from "sharp";

export type ImagePreset = "project" | "certificate" | "profile" | "icon";

export interface OptimizedImageResult {
  buffer: Buffer;
  contentType: "image/webp" | "image/svg+xml";
  extension: "webp" | "svg";
  originalSize: number;
  optimizedSize: number;
}

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
]);

const MAX_RAW_BYTES = 15 * 1024 * 1024; // 15 MB
const MAX_SVG_BYTES = 512 * 1024; // 512 KB

function sanitizeSvg(svgBuffer: Buffer): Buffer {
  if (svgBuffer.length > MAX_SVG_BYTES) {
    throw new Error("O arquivo SVG excede o limite de 512 KB para ícones.");
  }
  const content = svgBuffer.toString("utf8");
  if (!/<svg[\s>]/i.test(content)) {
    throw new Error("Arquivo SVG inválido.");
  }
  if (
    /<script[\s>]/i.test(content) ||
    /\son[a-z]+\s*=/i.test(content) ||
    /javascript\s*:/i.test(content)
  ) {
    throw new Error("O arquivo SVG contém conteúdo potencialmente inseguro.");
  }
  return svgBuffer;
}

function extractEmbeddedRasterFromSvg(svgBuffer: Buffer): Buffer | null {
  const content = svgBuffer.toString("utf8");
  const match = content.match(
    /data:image\/(?:png|jpeg|jpg|webp|avif);base64,([A-Za-z0-9+/=\s]+)/i
  );
  if (!match?.[1]) return null;
  const cleaned = match[1].replace(/\s+/g, "");
  return Buffer.from(cleaned, "base64");
}

export async function optimizeImageBuffer(
  buffer: Buffer,
  mimeType: string,
  preset: ImagePreset
): Promise<OptimizedImageResult> {
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    throw new Error(
      `Formato de imagem não suportado (${mimeType}). Use PNG, JPG, WebP, AVIF ou SVG.`
    );
  }

  if (buffer.length === 0) {
    throw new Error("O arquivo de imagem está vazio.");
  }

  if (buffer.length > MAX_RAW_BYTES) {
    throw new Error("A imagem original excede o limite máximo de 15 MB.");
  }

  if (preset === "icon" && mimeType === "image/svg+xml") {
    const cleanSvg = sanitizeSvg(buffer);
    return {
      buffer: cleanSvg,
      contentType: "image/svg+xml",
      extension: "svg",
      originalSize: buffer.length,
      optimizedSize: cleanSvg.length,
    };
  }

  let inputBuffer = buffer;
  if (mimeType === "image/svg+xml") {
    const embedded = extractEmbeddedRasterFromSvg(buffer);
    if (embedded) {
      inputBuffer = embedded;
    }
  }

  const maxDimension = preset === "icon" ? 256 : 1600;
  const quality = preset === "icon" ? 88 : 82;

  const optimized = await sharp(inputBuffer)
    .rotate()
    .resize({
      width: maxDimension,
      height: maxDimension,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality,
      effort: 5,
    })
    .toBuffer();

  return {
    buffer: optimized,
    contentType: "image/webp",
    extension: "webp",
    originalSize: buffer.length,
    optimizedSize: optimized.length,
  };
}
