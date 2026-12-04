import videos from '@/content/videos.json';

// Home hero film: silent, looping, from Crowned Women's own Mux account (public Playback ID, set in src/content/videos.json → hero).
export const HERO_PLAYBACK_ID = videos.hero.playbackId;
export const HERO_COVER = `https://image.mux.com/${HERO_PLAYBACK_ID}/thumbnail.webp?width=1920&time=${videos.hero.coverTime}`;
/** HLS stream capped at 720p: plenty for a background and light on data. */
export const heroStream = () => `https://stream.mux.com/${HERO_PLAYBACK_ID}.m3u8?max_resolution=720p`;

export const IMG = {
  programs: 'https://images.pexels.com/photos/33784419/pexels-photo-33784419.jpeg?auto=compress&cs=tinysrgb&w=1800',
  cgirls: 'https://images.pexels.com/photos/7805048/pexels-photo-7805048.jpeg?auto=compress&cs=tinysrgb&w=1800',
  voices: 'https://images.pexels.com/photos/9705705/pexels-photo-9705705.jpeg?auto=compress&cs=tinysrgb&w=1800',
  events: 'https://images.pexels.com/photos/6192450/pexels-photo-6192450.jpeg?auto=compress&cs=tinysrgb&w=1800',
  contact: 'https://images.pexels.com/photos/14831654/pexels-photo-14831654.jpeg?auto=compress&cs=tinysrgb&w=1800',
  aboutHero: 'https://images.pexels.com/photos/1181608/pexels-photo-1181608.jpeg?auto=compress&cs=tinysrgb&w=1800',
  aboutStory: 'https://images.pexels.com/photos/8798737/pexels-photo-8798737.jpeg?auto=compress&cs=tinysrgb&w=1800',
  aboutValues: 'https://images.pexels.com/photos/10484680/pexels-photo-10484680.jpeg?auto=compress&cs=tinysrgb&w=1800',
  team1: 'https://readdy.ai/api/search-image?query=Portrait%20of%20a%20confident%20Black%20woman%20executive%20director%20in%20elegant%20plum%20blazer%2C%20warm%20amber%20studio%20light%2C%20plain%20deep%20brown%20background%2C%20dignified%20editorial%20portrait%20photography%2C%20soft%20shadows%2C%20warm%20golden%20grade&width=900&height=1200&seq=cw-team-01&orientation=portrait',
  team2: 'https://readdy.ai/api/search-image?query=Portrait%20of%20a%20warm%20smiling%20Latina%20woman%20program%20director%20in%20cream%20knit%20sweater%2C%20warm%20amber%20studio%20light%2C%20plain%20deep%20brown%20background%2C%20dignified%20editorial%20portrait%20photography%2C%20soft%20shadows%2C%20warm%20golden%20grade&width=900&height=1200&seq=cw-team-02&orientation=portrait',
  team3: 'https://readdy.ai/api/search-image?query=Portrait%20of%20a%20thoughtful%20East%20Asian%20woman%20community%20advocate%20in%20charcoal%20coat%2C%20warm%20amber%20studio%20light%2C%20plain%20deep%20brown%20background%2C%20dignified%20editorial%20portrait%20photography%2C%20soft%20shadows%2C%20warm%20golden%20grade&width=900&height=1200&seq=cw-team-03&orientation=portrait',
  servicesHero: 'https://images.pexels.com/photos/14831743/pexels-photo-14831743.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s1: 'https://images.pexels.com/photos/23496508/pexels-photo-23496508.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s2: 'https://images.pexels.com/photos/6925187/pexels-photo-6925187.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s3: 'https://images.pexels.com/photos/1325746/pexels-photo-1325746.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s4: 'https://images.pexels.com/photos/6192221/pexels-photo-6192221.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s5: 'https://images.pexels.com/photos/7888760/pexels-photo-7888760.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s6: 'https://images.pexels.com/photos/5945801/pexels-photo-5945801.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s7: 'https://images.pexels.com/photos/17047405/pexels-photo-17047405.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s8: 'https://images.pexels.com/photos/6457590/pexels-photo-6457590.jpeg?auto=compress&cs=tinysrgb&w=1800',
  s9: 'https://images.pexels.com/photos/6192035/pexels-photo-6192035.jpeg?auto=compress&cs=tinysrgb&w=1800',
  cgirlsHero: 'https://images.pexels.com/photos/1181736/pexels-photo-1181736.jpeg?auto=compress&cs=tinysrgb&w=1800',
  cgirlsPath: 'https://images.pexels.com/photos/8497650/pexels-photo-8497650.jpeg?auto=compress&cs=tinysrgb&w=1800',
  eventsHero: 'https://images.pexels.com/photos/4344116/pexels-photo-4344116.jpeg?auto=compress&cs=tinysrgb&w=1800',
  partnersHero: 'https://images.pexels.com/photos/33768804/pexels-photo-33768804.jpeg?auto=compress&cs=tinysrgb&w=1800',
  involvedHero: 'https://images.pexels.com/photos/36752405/pexels-photo-36752405.jpeg?auto=compress&cs=tinysrgb&w=1800',
  donate: 'https://images.pexels.com/photos/6764782/pexels-photo-6764782.jpeg?auto=compress&cs=tinysrgb&w=1800',
  contactHero: 'https://images.pexels.com/photos/14831654/pexels-photo-14831654.jpeg?auto=compress&cs=tinysrgb&w=1800',
};