import { Suspense } from "react";
import { HeaderBar, LiveHeader } from "./header-bar";

/**
 * Site header. On the home page it sits on the big photo and turns white once
 * the page scrolls, as on Planity. On the results and profile pages it carries
 * a compact search. Both need the current URL, so the live header reads it on
 * the client and the plain bar stands in while a page is prerendered.
 */
export function SiteHeader() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 border-b border-line bg-white">
          <HeaderBar />
        </header>
      }
    >
      <LiveHeader />
    </Suspense>
  );
}
