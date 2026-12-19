// أسماء العملات للعرض (الكود من الـ API)
const CURRENCY_NAMES: Record<string, string> = {
  ILS: "شيكل",
  EGP: "جنيه مصري",
  USD: "دولار",
};

export const currencyName = (code: string): string =>
  CURRENCY_NAMES[code] ?? code;