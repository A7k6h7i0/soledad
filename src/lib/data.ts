import type { Post } from "./types";
import { imageUrl } from "./utils";

export const categories = [
  "Fashion",
  "Food",
  "Technology",
  "Style",
  "Living",
  "Culture",
] as const;

export const heroSlides: Post[] = [
  {
    id: "hero-1",
    title: "How to Spend the Perfect Day on Croatia's Most Magical Island",
    category: "Travel",
    date: "July 29, 2021",
    image: imageUrl(1018, 1600, 900),
    featured: true,
  },
  {
    id: "hero-2",
    title: "10 Best Workspace Gadgets To Totally Upgrade Your Desk Right Now",
    category: "Technology",
    date: "July 29, 2021",
    image: imageUrl(1059, 1600, 900),
  },
  {
    id: "hero-3",
    title: "5 Ways to Visit Antarctica, From Photography Journeys to Luxury Ships",
    category: "Travel",
    date: "July 29, 2021",
    image: imageUrl(1015, 1600, 900),
  },
  {
    id: "hero-4",
    title: "As Office Tenants Expect More Tech, Even the Windows Get Smart Today",
    category: "Technology",
    date: "July 29, 2021",
    image: imageUrl(119, 1600, 900),
  },
  {
    id: "hero-5",
    title: "A Guide For You To Understand The Principles Of Minimal Living Style",
    category: "Living",
    date: "July 29, 2021",
    image: imageUrl(340, 1600, 900),
  },
];

export const lifestylePosts: Post[] = [
  {
    id: "life-1",
    title: "The Ultimate Napa Valley Tour: Eat and Drink With T+L's Editor",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many.",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(330, 900, 560),
  },
  {
    id: "life-2",
    title: "How Biometrics May Be Key In Reducing The Hassles Of Travel",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many.",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(325, 900, 560),
  },
  {
    id: "life-3",
    title: "How You Can Take Part in National Travel and Tourism Week",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(300, 600, 375),
  },
  {
    id: "life-4",
    title: "This Travel Website Offers a 'Suite' Alternative to Airbnb Around",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(335, 600, 375),
  },
  {
    id: "life-5",
    title: "The Reason Why Solo Travel Can Be Good for Your Soul and Pocket",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(1080, 600, 375),
  },
  {
    id: "life-6",
    title: "Black Travel Vibes: Brazil is the Bucket List Trip You Need to Take",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(399, 600, 375),
  },
];

export const fashionPosts: Post[] = [
  {
    id: "fash-1",
    title: "Gemma Ward Used To Wish Fast Fashion Was Less Prevalent By Now",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(1035, 900, 560),
  },
  {
    id: "fash-2",
    title: "Slow Fashion: Tell Us About The Oldest Item of Clothing You Own",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(180, 600, 375),
  },
  {
    id: "fash-3",
    title: "23 Best Women's Watches 2019 – Top Fashion Watches For Women",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(401, 600, 375),
  },
  {
    id: "fash-4",
    title: "Met Gala 2019: Lady Gaga Makes Her Way To Fashion Event",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(402, 600, 375),
  },
  {
    id: "fash-5",
    title: "Gender-fluid Clothing Is Finally Having Its Fashion Moment",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(403, 600, 375),
  },
  {
    id: "fash-6",
    title: "Inclusive Fashion: A Plus-Size Opportunity in China Fashion Market",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(404, 600, 375),
  },
];

export const healthPosts: Post[] = [
  {
    id: "health-1",
    title:
      "How To Get Your Partner On Board With A Healthy Lifestyle Change With You",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(350, 900, 560),
  },
  {
    id: "health-2",
    title: "Here Are 10 Easy Ways To Live A Longer and Healthier Life Right Now",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(360, 900, 560),
  },
  {
    id: "health-3",
    title: "This Calculator Will Guess How Many Healthy Years of Life You Have",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(405, 900, 560),
  },
  {
    id: "health-4",
    title: "Is Noise Pollution the Next Big Public-Health Crisis In Next Decade?",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(406, 900, 560),
  },
  {
    id: "health-5",
    title: "Health Matters: Lifting your Mood and Improving your Health Today",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(407, 900, 560),
  },
  {
    id: "health-6",
    title: "Doctors Reveal 15 Things You Should Do to Avoid Having a Stroke",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many. Whether it is finally time to explore the world again or simply reconnect with loved ones, wellness journeys are leading the way.",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(408, 900, 560),
  },
];

export const techPosts: Post[] = [
  {
    id: "tech-1",
    title: "Could High-flying Drones Power Your Home One Day In Future?",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(1062, 700, 438),
  },
  {
    id: "tech-2",
    title: "Why Canon and Nikon Need to Make a Full Frame Camera",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(250, 700, 438),
  },
  {
    id: "tech-3",
    title: "Sony: PlayStation 5 Won't Launch In The Next 12 Months",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(409, 700, 438),
  },
  {
    id: "tech-4",
    title: "Discover Global Camera Lens Market Upcoming Trends & Growth",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(410, 700, 438),
  },
  {
    id: "tech-5",
    title: "Deal: Woot Offers Two Google Home Minis For $48 (51 Percent Off)",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(280, 700, 438),
  },
];

export const stylePosts: Post[] = [
  {
    id: "style-1",
    title:
      "'A Fairytale Brand': Pretty Little Thing Joins Fashion Top Brands Worldwide",
    excerpt:
      "Luxury travel is back. The pandemic-weary population is emerging from lockdowns with the goal of relaxing and reviving senses dulled by one zoom meeting too many.",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(305, 900, 560),
  },
  {
    id: "style-2",
    title: "The Best Street Style From Tbilisi Fashion Week Fall 2019 High End",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(188, 600, 375),
  },
  {
    id: "style-3",
    title: "Meghan Markle's Royal Style: A Detailed Guide to the Duchess",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(200, 600, 375),
  },
  {
    id: "style-4",
    title: "Looking For Fresh Style Inspiration? Go to Seoul This Summer",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(240, 600, 375),
  },
  {
    id: "style-5",
    title: "How To Have Clean Home Without Disturb Your Lovely Dogs",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(237, 600, 375),
  },
];

export const videoPosts: Post[] = [
  {
    id: "vid-1",
    title: "How To Live A Minimal Life Style With Your Significant Other",
    category: "Video",
    date: "July 30, 2021",
    image: imageUrl(340, 900, 506),
  },
  {
    id: "vid-2",
    title: "Beats' Studio 3 Wireless Headphones Drop To Lowest Price on Amazon",
    category: "Video",
    date: "July 30, 2021",
    image: imageUrl(260, 600, 338),
  },
  {
    id: "vid-3",
    title: "14 Incredible Places to Visit If You Need Peace and Relaxation",
    category: "Video",
    date: "July 30, 2021",
    image: imageUrl(1050, 600, 338),
  },
  {
    id: "vid-4",
    title: "Look Pretty In Pink Like Hailey in Alexander Wang",
    category: "Video",
    date: "July 30, 2021",
    image: imageUrl(120, 600, 338),
  },
];

export const latestPosts: Post[] = [
  {
    id: "latest-1",
    title: "Gemma Ward Used To Wish Fast Fashion Was Less Prevalent By Now",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(1035, 600, 375),
  },
  {
    id: "latest-2",
    title: "How Realistic Fake Foods Are Made For TV Show And Movies",
    category: "Food",
    date: "July 30, 2021",
    image: imageUrl(1043, 600, 375),
  },
  {
    id: "latest-3",
    title: "Killing Comments Won't Cure Our Toxic Internet Culture",
    category: "Culture",
    date: "July 30, 2021",
    image: imageUrl(380, 600, 375),
  },
  {
    id: "latest-4",
    title:
      "How To Get Your Partner On Board With A Healthy Lifestyle Change With You",
    category: "Health",
    date: "July 30, 2021",
    image: imageUrl(350, 600, 375),
  },
  {
    id: "latest-5",
    title:
      "'A Fairytale Brand': Pretty Little Thing Joins Fashion Top Brands Worldwide",
    category: "Style",
    date: "July 30, 2021",
    image: imageUrl(305, 600, 375),
  },
  {
    id: "latest-6",
    title: "Could High-flying Drones Power Your Home One Day In Future?",
    category: "Technology",
    date: "July 30, 2021",
    image: imageUrl(1062, 600, 375),
  },
  {
    id: "latest-7",
    title: "The Ultimate Napa Valley Tour: Eat and Drink With T+L's Editor",
    category: "Travel",
    date: "July 30, 2021",
    image: imageUrl(330, 600, 375),
  },
  {
    id: "latest-8",
    title: "Slow Fashion: Tell Us About The Oldest Item of Clothing You Own",
    category: "Fashion",
    date: "July 30, 2021",
    image: imageUrl(180, 600, 375),
  },
];

export const sidebarPopular: Post[] = [
  fashionPosts[0],
  lifestylePosts[0],
  techPosts[0],
  stylePosts[0],
  healthPosts[0],
];

export const navLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Fashion", href: "#fashion" },
  { label: "Technology", href: "#technology" },
  { label: "Travel", href: "#lifestyle" },
  { label: "Health", href: "#health" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "YouTube", href: "#" },
];

export const subscribeBannerImage = imageUrl(1060, 600, 800);
