import { Suspense } from "react";
import { HeaderBar, LiveHeaderBar } from "./header-bar";

/**
 * Site header. On the results and profile pages it carries a compact search,
 * as on Planity, so it needs the current URL: the live bar reads it on the
 * client, and the plain bar stands in while a page is prerendered.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Suspense fallback={<HeaderBar />}>
        <LiveHeaderBar />
      </Suspense>
    </header>
  );
}
