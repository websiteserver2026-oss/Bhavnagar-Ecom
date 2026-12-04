export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
  "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois",
  "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana",
  "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah",
  "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
];

export const US_RING_SIZES = [
  "3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"
];

export const US_KARATS = ["14K", "18K", "10K", "Platinum"];

export const US_METALS = [
  "14K White Gold",
  "14K Yellow Gold",
  "14K Rose Gold",
  "18K White Gold",
  "18K Yellow Gold",
  "18K Rose Gold",
  "950 Platinum",
];

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

export const CATEGORIES = [
  { name: "Rings", slug: "rings", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "Necklaces", slug: "necklaces", image: `${SUPABASE_IMG_BASE}/sample-catalog/p06-yellow-1.jpg` },
  { name: "Bangles", slug: "bangles", image: `${SUPABASE_IMG_BASE}/sample-catalog/p09-bangle-1.jpg` },
  { name: "Earrings", slug: "earrings", image: `${SUPABASE_IMG_BASE}/sample-catalog/p04-white-1.jpg` },
  { name: "Bracelets", slug: "bracelets", image: `${SUPABASE_IMG_BASE}/sample-catalog/p08-bracelet-1.jpg` },
  { name: "Pendants", slug: "pendants", image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg` },
  { name: "Chains", slug: "chains", image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg` },
  { name: "Mangalsutra", slug: "mangalsutra", image: `${SUPABASE_IMG_BASE}/sample-catalog/p06-yellow-1.jpg` },
  { name: "Sets", slug: "sets", image: `${SUPABASE_IMG_BASE}/sample-catalog/p10-bridal-1.jpg` },
  { name: "Anklets", slug: "anklets", image: `${SUPABASE_IMG_BASE}/sample-catalog/p08-bracelet-1.jpg` },
  { name: "Nose Pins", slug: "nose-pins", image: `${SUPABASE_IMG_BASE}/sample-catalog/p04-white-1.jpg` },
];

export const SETTING_STYLES = [
  { name: "3 Prong", slug: "3-prong", image: `${SUPABASE_IMG_BASE}/sample-catalog/p04-white-1.jpg` },
  { name: "4 Prong", slug: "4-prong", image: `${SUPABASE_IMG_BASE}/sample-catalog/p08-bracelet-1.jpg` },
  { name: "5 Prong", slug: "5-prong", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "6 Prong", slug: "6-prong", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "8 Prong", slug: "8-prong", image: `${SUPABASE_IMG_BASE}/editorial/craft-setting-macro.jpg` },
  { name: "Bezel", slug: "bezel", image: `${SUPABASE_IMG_BASE}/sample-catalog/p06-yellow-1.jpg` },
  { name: "Pavé", slug: "pave", image: `${SUPABASE_IMG_BASE}/sample-catalog/p09-bangle-1.jpg` },
  { name: "Flush", slug: "flush", image: `${SUPABASE_IMG_BASE}/sample-catalog/p03-white-1.jpg` },
  { name: "Halo", slug: "halo", image: `${SUPABASE_IMG_BASE}/sample-catalog/p05-yellow-1.jpg` },
  { name: "Double Halo", slug: "double-halo", image: `${SUPABASE_IMG_BASE}/sample-catalog/p05-yellow-1.jpg` },
  { name: "Hidden Halo", slug: "hidden-halo", image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg` },
  { name: "Basket", slug: "basket", image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg` },
  { name: "Cathedral", slug: "cathedral", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "Knife Edge", slug: "knife-edge", image: `${SUPABASE_IMG_BASE}/1784696365969-iocyogq.jpeg` },
  { name: "Split Shank", slug: "split-shank", image: `${SUPABASE_IMG_BASE}/editorial/craft-finished-artistry.jpg` },
  { name: "Twisted Shank", slug: "twisted-shank", image: `${SUPABASE_IMG_BASE}/editorial/craft-setting-macro.jpg` },
  { name: "Euro Shank", slug: "euro-shank", image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg` },
  { name: "Tulip Setting", slug: "tulip-setting", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "Lotus Setting", slug: "lotus-setting", image: `${SUPABASE_IMG_BASE}/sample-catalog/p05-yellow-1.jpg` },
  { name: "Crown Setting", slug: "crown-setting", image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg` },
  { name: "Micro Pavé", slug: "micro-pave", image: `${SUPABASE_IMG_BASE}/sample-catalog/micro-pave-white.jpg` },
  { name: "Channel Set Solitaire", slug: "channel-set-solitaire", image: `${SUPABASE_IMG_BASE}/sample-catalog/p10-bridal-1.jpg` },
  { name: "Floating Ring", slug: "floating-ring", image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg` },
];

export const DIAMOND_SHAPES = [
  { name: "Round", slug: "round", image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg` },
  { name: "Princess", slug: "princess", image: `${SUPABASE_IMG_BASE}/editorial/learn-diamond-anatomy.jpg` },
  { name: "Oval", slug: "oval", image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg` },
  { name: "Cushion", slug: "cushion", image: `${SUPABASE_IMG_BASE}/editorial/craft-finished-artistry.jpg` },
  { name: "Emerald", slug: "emerald", image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg` },
  { name: "Pear", slug: "pear", image: `${SUPABASE_IMG_BASE}/sample-catalog/p05-yellow-1.jpg` },
  { name: "Marquise", slug: "marquise", image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg` },
  { name: "Radiant", slug: "radiant", image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg` },
  { name: "Asscher", slug: "asscher", image: `${SUPABASE_IMG_BASE}/editorial/learn-diamond-anatomy.jpg` },
  { name: "Heart", slug: "heart", image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg` },
  { name: "Trillion", slug: "trillion", image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg` },
  { name: "Baguette", slug: "baguette", image: `${SUPABASE_IMG_BASE}/sample-catalog/p03-white-1.jpg` },
  { name: "Triangle", slug: "triangle", image: `${SUPABASE_IMG_BASE}/editorial/learn-diamond-anatomy.jpg` },
];
