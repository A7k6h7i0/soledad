import { imageUrl } from "../src/lib/utils.ts";
import {
  heroSlides,
  lifestylePosts,
  fashionPosts,
  healthPosts,
  techPosts,
  stylePosts,
  videoPosts,
  latestPosts,
  subscribeBannerImage,
} from "../src/lib/data.ts";

const all = [
  ...heroSlides,
  ...lifestylePosts,
  ...fashionPosts,
  ...healthPosts,
  ...techPosts,
  ...stylePosts,
  ...videoPosts,
  ...latestPosts,
].map((p) => p.image);

all.push(subscribeBannerImage);

let failed = 0;
for (const url of all) {
  const r = await fetch(url, { redirect: "follow" });
  if (r.status !== 200) {
    failed++;
    console.log("FAIL", r.status, url);
  }
}
console.log(`Checked ${all.length} images. Failed: ${failed}`);
