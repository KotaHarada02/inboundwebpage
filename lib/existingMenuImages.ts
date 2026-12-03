/**
 * Static allowlist of menu image files present under `public/images/menu/`.
 * Used instead of `fs.existsSync` because Cloudflare Workers do not support runtime FS access.
 */
export const EXISTING_MENU_IMAGE_URLS: ReadonlySet<string> = new Set([
  '/images/menu/aged-limited.jpg',
  '/images/menu/akishika-highball.jpg',
  '/images/menu/akishika-tasting.jpg',
  '/images/menu/atsuage.jpg',
  '/images/menu/beer-001.jpg',
  '/images/menu/black-head-ipa.jpg',
  '/images/menu/burnt-shrimp-miso-ramen.jpg',
  '/images/menu/choinomi-set.jpg',
  '/images/menu/draft-regular.jpg',
  '/images/menu/draft-seasonal.jpg',
  '/images/menu/fermentation-gozen.jpg',
  '/images/menu/fermented-fries.jpg',
  '/images/menu/hokkaido-miso-corn.jpg',
  '/images/menu/ippin-5.jpg',
  '/images/menu/japanese-white-no9-barrel.jpg',
  '/images/menu/junmai-daiginjo.jpg',
  '/images/menu/junmai-ginjo.jpg',
  '/images/menu/junmai.jpg',
  '/images/menu/kae-dama.jpg',
  '/images/menu/karaage-gozen.jpg',
  '/images/menu/karaage-shin.jpg',
  '/images/menu/kids-ramen.jpg',
  '/images/menu/light-shrimp-miso-ramen.jpg',
  '/images/menu/local-pickles.jpg',
  '/images/menu/marinated-noodle-refill-egg.jpg',
  '/images/menu/marinated-noodle-refill-garlic.jpg',
  '/images/menu/midnight-red-miso.jpg',
  '/images/menu/midnight-tsukemen-6.jpg',
  '/images/menu/midnight-tsukemen-8.jpg',
  '/images/menu/midnight-white-miso.jpg',
  '/images/menu/miso-chashu-carpaccio.jpg',
  '/images/menu/niku-miso-tofu.jpg',
  '/images/menu/oden-3.jpg',
  '/images/menu/oden-7.jpg',
  '/images/menu/orize-malt-pale-ale.jpg',
  '/images/menu/oryzae-golden-ale.jpg',
  '/images/menu/osaru-ipa.jpg',
  '/images/menu/pale-ale.jpg',
  '/images/menu/parallel-ipa.jpg',
  '/images/menu/pilsner.jpg',
  '/images/menu/potato-salad.jpg',
  '/images/menu/red-miso.jpg',
  '/images/menu/sake-001.jpg',
  '/images/menu/shrimp-curry.jpg',
  '/images/menu/spicy-miso.jpg',
  '/images/menu/stout.jpg',
  '/images/menu/toyono-ramen.jpg',
  '/images/menu/tsukemen-ver8.jpg',
  '/images/menu/vegan-tantanmen.jpg',
  '/images/menu/vege-board.jpg',
  '/images/menu/vegi-miso.jpg',
  '/images/menu/w-ipa.jpg',
  '/images/menu/weizen.jpg',
  '/images/menu/white-miso.jpg',
  '/images/menu/yoidore-set.jpg',
]);

/**
 * Return true when a menu item image URL points to a static file under `public/images/menu/`
 * or an admin-uploaded R2 asset under `/media/`.
 */
export function hasExistingMenuImage(imageUrl?: string | null): imageUrl is string {
  if (!imageUrl) return false;
  return imageUrl.startsWith('/media/') || EXISTING_MENU_IMAGE_URLS.has(imageUrl);
}
