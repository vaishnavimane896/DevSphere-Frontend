// Single place that knows how the signed-in state is stored.
export const TOKEN_KEY = "devsphere_token";
export const isSignedIn = () => Boolean(localStorage.getItem(TOKEN_KEY));
