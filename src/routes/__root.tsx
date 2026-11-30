import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useLocation,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import siteCss from "../styles/awh.css?url";
import { SiteHeader, SiteFooter, MobileBar } from "@/components/awh/SiteChrome";
import { SiteProvider } from "@/components/awh/SiteContext";
import { LiveChat } from "@/components/awh/LiveChat";
import { PortalAuthProvider } from "@/context/PortalAuthContext";
import { CRMAuthProvider } from "@/context/CRMAuthContext";
import { CRMProvider } from "@/context/CRMContext";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  const location = useLocation();
  const inApp = location.pathname.startsWith("/crm") || location.pathname.startsWith("/portal");
  const home = inApp ? (location.pathname.startsWith("/crm") ? "/crm" : "/portal") : "/";
  const body = (
    <div className="nf">
      <div className="wrap">
        <b>404</b>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="ctas">
          <Link to={home} className="btn btn--navy">
            Go home
          </Link>
          {!inApp && (
            <a href="/contact" className="btn btn--ghost">
              Contact us
            </a>
          )}
        </div>
      </div>
    </div>
  );
  // Inside the CRM/portal the page renders without the website chrome, so wrap it for the theme.
  return inApp ? <div className="awh">{body}</div> : body;
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Book Publishing & Ghostwriting Services | American Writers Hub" },
      {
        name: "description",
        content:
          "Publish your book with American Writers Hub. Ghostwriters, editors and designers take your book from idea to Amazon and 200+ stores. Free consultation.",
      },
      { name: "author", content: "American Writers Hub" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-video-preview:-1" },
      { name: "theme-color", content: "#0a2745" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "American Writers Hub" },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:title",
        content: "Book Publishing & Ghostwriting Services | American Writers Hub",
      },
      {
        property: "og:description",
        content:
          "Publish your book with American Writers Hub. Ghostwriters, editors and designers take your book from idea to Amazon and 200+ stores.",
      },
      { property: "og:image", content: "https://americanwritershub.com/img/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://americanwritershub.com/img/og-image.jpg" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: siteCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const location = useLocation();
  const isPortal = location.pathname.startsWith("/portal");
  const isCRM = location.pathname.startsWith("/crm");

  return (
    <CRMAuthProvider>
      <CRMProvider>
        <PortalAuthProvider>
          {isPortal || isCRM ? (
            <Outlet />
          ) : (
            <>
              <div className="awh">
                <SiteProvider>
                  <SiteHeader />
                  <main>
                    <Outlet />
                  </main>
                  <SiteFooter />
                  <MobileBar />
                </SiteProvider>
              </div>
              <LiveChat />
            </>
          )}
          <Toaster />
        </PortalAuthProvider>
      </CRMProvider>
    </CRMAuthProvider>
  );
}
