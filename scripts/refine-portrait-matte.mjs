import sharp from "sharp";

const input = "public/assets/portrait-alexander-cheprasov-cutout.png";
const output = "public/assets/portrait-alexander-cheprasov-cutout-v2.png";
const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const source = Buffer.from(data);
const { width, height, channels } = info;
const alpha = new Uint8Array(width * height);

for (let index = 0; index < alpha.length; index += 1) alpha[index] = source[index * channels + 3];

function blurredAlpha(x, y) {
  let total = 0;
  let weight = 0;
  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      const px = Math.min(width - 1, Math.max(0, x + dx));
      const py = Math.min(height - 1, Math.max(0, y + dy));
      const cellWeight = dx === 0 && dy === 0 ? 4 : dx === 0 || dy === 0 ? 2 : 1;
      total += alpha[py * width + px] * cellWeight;
      weight += cellWeight;
    }
  }
  return total / weight;
}

const clean = Buffer.alloc(source.length);
const green = [23, 231, 27];

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const pixel = y * width + x;
    const offset = pixel * channels;
    const originalAlpha = alpha[pixel];
    let softenedAlpha = originalAlpha;

    // Soften only the semi-transparent matte around hair and clothing edges.
    if (originalAlpha > 8 && originalAlpha < 247) {
      softenedAlpha = Math.round(originalAlpha * 0.58 + blurredAlpha(x, y) * 0.42);
    }

    const opacity = originalAlpha / 255;
    let red = source[offset];
    let greenChannel = source[offset + 1];
    let blue = source[offset + 2];

    // Remove the green-screen colour mathematically from partially transparent pixels.
    if (opacity > 0.08 && opacity < 0.999) {
      red = Math.max(0, Math.min(255, (red - (1 - opacity) * green[0]) / opacity));
      greenChannel = Math.max(0, Math.min(255, (greenChannel - (1 - opacity) * green[1]) / opacity));
      blue = Math.max(0, Math.min(255, (blue - (1 - opacity) * green[2]) / opacity));
      const neutralLimit = Math.max(red, blue) * 1.08 + 4;
      greenChannel = Math.min(greenChannel, neutralLimit);
    }

    clean[offset] = Math.round(red);
    clean[offset + 1] = Math.round(greenChannel);
    clean[offset + 2] = Math.round(blue);
    clean[offset + 3] = softenedAlpha;
  }
}

await sharp(clean, { raw: { width, height, channels } }).png({ compressionLevel: 9 }).toFile(output);
await sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
  .composite([{ input: output }])
  .png()
  .toFile("work/portrait-matte-preview.png");
console.log(JSON.stringify({ output, width, height }));
