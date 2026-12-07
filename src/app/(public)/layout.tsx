import { NavBar } from "@/components/marketing/nav-bar";

// Marketing pages. The (public) route group adds no URL segment: this page is "/".
export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <NavBar />
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
