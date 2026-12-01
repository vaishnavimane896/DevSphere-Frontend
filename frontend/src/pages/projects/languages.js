// Colour dot per language for the Explore page and the share form.
export const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219", "C++": "#f34b7d",
  Go: "#00ADD8", Rust: "#dea584", PHP: "#4F5D95", Kotlin: "#A97BFF", Swift: "#F05138", Other: "#8b93a7",
};
export const LANGUAGES = Object.keys(LANGUAGE_COLORS);
export const colorOf = (language) => LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other;
