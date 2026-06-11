import "server-only";

const dictionaries = {
    uz: () => import("./uz.json").then((module) => module.default),
    en: () => import("./en.json").then((module) => module.default),
};

export const getDictionary = async (locale: "uz" | "en") =>
    dictionaries[locale]?.() ?? dictionaries.uz();