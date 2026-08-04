import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col font-work-sans">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <NavBar />

      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>

      <Footer />
    </div>
  );
}
