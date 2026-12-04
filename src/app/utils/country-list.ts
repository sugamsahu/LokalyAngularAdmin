/**
 * The countries to offer in a country dropdown: those whose ids are in the
 * comma-separated setting, in that order. Ids match exactly, and ids that are
 * not in the list are skipped, so the dropdown never gets an empty entry.
 */
export function pickCountries(countries: any[], ids: string | null | undefined): any[] {
  const all = Array.isArray(countries) ? countries : [];
  return String(ids ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter((id) => id !== '')
    .map((id) => all.find((country) => String(country?.id) === id))
    .filter((country) => country != null);
}
