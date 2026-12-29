import videos from '@/content/videos.json';

// Home hero film: silent, looping, from Crowned Women's own Mux account (public Playback ID, set in src/content/videos.json → hero).
export const HERO_PLAYBACK_ID = videos.hero.playbackId;
export const HERO_COVER = `https://image.mux.com/${HERO_PLAYBACK_ID}/thumbnail.webp?width=1920&time=${videos.hero.coverTime}`;
/** HLS stream capped at 720p: plenty for a background and light on data. */
export const heroStream = () => `https://stream.mux.com/${HERO_PLAYBACK_ID}.m3u8?max_resolution=720p`;

export const IMG = {
  programs: '/media/photos/stock-33784419.webp',
  cgirls: '/media/photos/stock-1181432.webp',
  voices: '/media/photos/stock-9705705.webp',
  events: '/media/photos/stock-6192450.webp',
  contact: '/media/photos/stock-14831654.webp',
  aboutHero: '/media/photos/stock-1181608.webp',
  aboutStory: '/media/photos/stock-1181360.webp',
  aboutValues: '/media/photos/stock-10484680.webp',
  servicesHero: '/media/photos/stock-14831743.webp',
  s1: '/media/photos/stock-23496508.webp',
  s2: '/media/photos/stock-8770083.webp',
  s3: '/media/photos/stock-1325746.webp',
  s4: '/media/photos/stock-6192221.webp',
  s5: '/media/photos/stock-40592783.webp',
  s6: '/media/photos/stock-7446597.webp',
  s7: '/media/photos/stock-17047405.webp',
  s8: '/media/photos/stock-6457590.webp',
  s9: '/media/photos/stock-6192035.webp',
  cgirlsHero: '/media/photos/stock-1181736.webp',
  cgirlsPath: '/media/photos/stock-8497650.webp',
  eventsHero: '/media/photos/stock-8154682.webp',
  partnersHero: '/media/photos/stock-9034969.webp',
  involvedHero: '/media/photos/stock-36752405.webp',
  donate: '/media/photos/stock-6764782.webp',
  contactHero: '/media/photos/stock-14831654.webp',
};