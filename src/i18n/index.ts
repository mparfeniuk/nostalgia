export const i18n = {
  ua: {
    addThought: "Додати свої сокровенні думки",
    selectPlace: "Виберіть місце",
    save: "Зберегти",
    cancel: "Скасувати",
    yourThought: "Ваша думка",
    streetView: "Street View",
    appTitle: "Nostalgia",
  },
  en: {
    addThought: "Add your thoughts",
    selectPlace: "Select a place",
    save: "Save",
    cancel: "Cancel",
    yourThought: "Your thought",
    streetView: "Street View",
    appTitle: "Nostalgia",
  },
};

export type Language = "ua" | "en";

export const getLanguage = (): Language => {
  const stored = localStorage.getItem("language");
  return stored === "ua" || stored === "en" ? stored : "ua";
};

export const setLanguage = (lang: Language) => {
  localStorage.setItem("language", lang);
};

