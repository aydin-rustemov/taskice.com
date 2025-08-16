// src/lib/i18n/getDictionary.ts
export const getDictionary = async (locale: string) => {
  const dictionary = await import(`./translations/${locale}.json`);
  return dictionary.default;
};
