/**
 * Soft cross-page transition. Templates re-mount on every navigation;
 * a CSS animation (not JS) keeps first paint fast and works before hydration.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
