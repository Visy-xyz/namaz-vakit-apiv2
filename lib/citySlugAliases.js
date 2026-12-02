/**
 * Slugs that older app builds still send, mapped to the file that exists.
 *
 * `tirane` came from a pre-catalog build and it is the capital, so every
 * request from those installs 404'd — and each 404 made the client retry the
 * backup URL and then the other host before giving up: four edge requests for
 * nothing, on every app open. Resolving it here fixes installs that will never
 * be updated. Kept tiny and explicit; anything broader belongs in the catalog.
 *
 * Retired files, resolved to the one that is still refreshed:
 * - fr/ro/sk/ua/us: countries-all.json stored "İ" double-encoded as "Ä°", so
 *   seven districts also got a slug with the letter dropped (`vllefranche`
 *   beside `villefranche`). The names are repaired and the misspelt copies
 *   removed (2026-12).
 * - mc/monte_karlo: Diyanet no longer has district 15544 ("no record with
 *   this Id", 2026-12-01); Monaco proper is the same place.
 * The catalogs are disjoint, so an alias for a country one repo does not
 * serve is inert there; the file stays identical across both repos.
 */
export const CITY_SLUG_ALIASES = {
  al: { tirane: 'tirana', tiran: 'tirana' },
  fr: { vllefranche: 'villefranche' },
  mc: { monte_karlo: 'monaco' },
  ro: { cucurova: 'ciucurova', resta: 'resita' },
  sk: { zempln: 'zemplin' },
  ua: { henchesk: 'henichesk', hmelntsk: 'hmelnitski' },
  us: { vctorville: 'victorville' },
};

/** The slug to read from disk for a requested one; unchanged when no alias applies. */
export function resolveCitySlug(countryCode, slug) {
  const cc = String(countryCode).toLowerCase();
  const s = String(slug).toLowerCase();
  return CITY_SLUG_ALIASES[cc]?.[s] ?? s;
}
