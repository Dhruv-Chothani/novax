import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
    </div>
  );
}
