import { type Lang } from './locales';

export const LANG_STORAGE_KEY = 'ujivo-lang';

/** Сохраняет явный выбор языка в переключателе. URL при этом не меняется автоматически. */
export const persistLang = (lang: Lang): void => {
	try {
		localStorage.setItem(LANG_STORAGE_KEY, lang);
	} catch {
		/* private mode / disabled storage */
	}
};
