import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const dir = "public/optimized";
await mkdir(dir, { recursive: true });
for (const photo of ["solar", "city", "team", "forest", "people"]) {
  const source = sharp("public/assets/" + photo + ".webp");
  for (const width of [480, 764]) {
    await source.clone().resize(width, Math.round(width * 508 / 764), {
      position: "east",
    }).webp({ quality: 80 }).toFile(dir + "/" + photo + "-" + width + ".webp");
  }
}

const hero = sharp("public/assets/solar.webp");
await hero.clone().resize(1200).webp({ quality: 82 }).toFile(dir + "/solar-1200.webp");
await hero.clone().resize(2022).webp({ quality: 85 }).toFile(dir + "/solar-2022.webp");

const symbol = sharp("public/assets/eden-symbol.png");
for (const [name, size] of [["icon", 64], ["apple-touch-icon", 180]]) {
  await symbol.clone().resize(size, size, { fit: "contain", background: "#f8faf7" })
    .png().toFile(dir + "/" + name + ".png");
}

const logo = await sharp("public/assets/eden-horizontal.png").resize(920).toBuffer();
const band = ["#104a39", "#217d75", "#d8a74a"].map((background, i) => ({
  input: { create: { width: 400, height: 24, channels: 3, background } },
  left: 400 * i,
  top: 606,
}));
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f8faf7" } })
  .composite([{ input: logo, gravity: "centre" }, ...band])
  .jpeg({ quality: 92 }).toFile(dir + "/share.jpg");
