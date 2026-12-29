
## Food pantry / food bank section for funders (11 Nov 2026)
- The "What funders receive" list states reporting commitments (updates, photos, financial reports on request, recognition). Confirm the organization is happy to offer these.
- Funding-package button opens an email: make sure a short funding package (PDF) is ready to send back.
- Only 2 films are in Crowned's own Mux account; the 2 older films from the previous (not theirs) account were removed. Upload the others to their Mux and add the Playback IDs in `src/content/videos.json`.
- Marita's surname for the Food Pantry section.

## Share previews (11 Nov 2026)
- [ ] Confirm https://crownedwomenandfamilycommunityservices.org is the official address. If the client owns crowned.org (or another short domain), point it here with a redirect.
- [ ] No social media accounts are listed in the site's structured data yet: add them (`sameAs`) once confirmed.

## Removed 13 Nov 2026
- Home page "voices" testimonials (Sarah M., Maya L., Elena R.) were marked "confirm with client before launch" and the same quotes appear in another client's template, so they were taken off the live site. The text is still in `src/i18n/local/*/common.ts` under `testimonials`: put the panel back only with real quotes the women agreed to share.

## Forms (action needed)
- The RSVP, inquiry and volunteer forms still send to Readdy's form service (`readdy.ai/api/form/...`), not to Crowned's inbox. Create a free Web3Forms key with Crowned's email (see the report) so messages arrive.

## Programs and photos (3 Dec 2026)
- Programs named in Crowned Women's own style (EN + FR): Crown Care Counselling (was Family Counseling), Crown Jewels Youth Mentorship, Fresh Crown Welcome (newcomers), Shine Her Light, Board & Civic Readiness, CGIRLS, plus three new: Silver Crown Seniors, Queen's Enterprise Lab (small business and women in tech), Royal Heritage Nights. The food pantry is now "Crowned Table". Confirm leads and schedules for the new ones before promoting dates.
- 22 AI placeholder pictures replaced with free Pexels photos in North American settings. ❓ Still AI: the three team portraits on About (team1–3 in `src/mocks/media.ts`): send real photos of the team.
- ❓ The testimonials in `src/i18n/local/*/common.ts` (e.g. "Elena R., Youth Mentor") look invented: confirm they are real people who agreed, or remove them.
- (29 Dec 2026) About page, leadership: the three computer-generated portraits are gone (two no longer opened) and initials are shown. ❓ Confirm the names (Sarah Jenkins, Elena Rodriguez, Marcia Chen; elsewhere the site says Marita is executive director) and send real photos.
