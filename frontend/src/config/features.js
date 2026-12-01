/**
 * Feature switches. One place decides what is visible.
 * A feature set to `false` disappears from the user sidebar, the admin sidebar, the landing page,
 * the dashboard, and its routes redirect away. Flip to `true` to bring it back.
 */
export const FEATURES = {
  teams: false,
  resources: false,
  questions: false,
};

export const isEnabled = (key) => key == null || FEATURES[key] !== false;
