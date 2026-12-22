export type Theme = "light" | "dark";

const THEME_KEY = "portfolio-workspace-theme";
const SPLASH_KEY = "portfolio-splash-seen";

/**
 * Runs before first paint, so a saved dark theme never flashes light and the
 * splash screen only plays once per browsing session.
 */
export const THEME_SCRIPT = `(function(){
  var root=document.documentElement,theme;
  try{
    theme=localStorage.getItem("${THEME_KEY}");
    if(sessionStorage.getItem("${SPLASH_KEY}"))root.dataset.splash="seen";
    sessionStorage.setItem("${SPLASH_KEY}","1");
  }catch(e){}
  if(theme!=="light"&&theme!=="dark")theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
  root.dataset.theme=theme;
})()`;

export function toggleTheme(): void {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
  // Without this, every link and button fades at its own pace during the switch.
  root.dataset.switching = "";
  root.dataset.theme = next;
  void root.offsetHeight;
  delete root.dataset.switching;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Without storage the choice lasts for this visit only.
  }
}
