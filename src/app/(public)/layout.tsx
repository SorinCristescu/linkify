import { SiteHeader } from "@/components/site/site-header";

// Marketing pages. The (public) route group adds no URL segment: this page is "/".
export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
