const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_PROOF_BYTES = 5 * 1024 * 1024; // حد الـ API
const COMPRESS_ABOVE_BYTES = 1024 * 1024;
const MAX_SIDE_PX = 1600;

/** خطأ برسالة جاهزة للعرض */
export class ProofError extends Error {}

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

export async function prepareProof(file: File): Promise<File> {
  const isAllowed = ALLOWED_TYPES.includes(file.type);
  if (isAllowed && file.size <= COMPRESS_ABOVE_BYTES) return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    // ما قدرنا نفتحها: بتنقبل كما هي لو صيغتها وحجمها مسموحين
    if (isAllowed && file.size <= MAX_PROOF_BYTES) return file;
    throw new ProofError(
      isAllowed
        ? "حجم الصورة أكبر من 5 ميغا"
        : "الصيغة مش مدعومة، ارفعي صورة JPG أو PNG",
    );
  }

  const scale = Math.min(1, MAX_SIDE_PX / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new ProofError("ما قدرنا نجهّز الصورة، جرّبي صورة ثانية");
  }
  // خلفية بيضا عشان الـ PNG الشفاف ما يصير أسود
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await toBlob(canvas, "image/jpeg", 0.82);
  if (!blob || blob.size > MAX_PROOF_BYTES) {
    throw new ProofError("ما قدرنا نصغّر الصورة، جرّبي صورة ثانية");
  }
  // لو الأصلية (المسموحة) أصغر، منبعتها هي
  if (isAllowed && blob.size >= file.size) return file;

  const baseName = file.name.replace(/\.[^.]+$/, "") || "proof";
  return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
}