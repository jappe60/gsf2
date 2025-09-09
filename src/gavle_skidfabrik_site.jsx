import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function GavleSkidfabrik() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) {
      setLang(savedLang);
    } else {
      const browserLang = navigator.language.startsWith("sv") ? "sv" : "en";
      setLang(browserLang);
      localStorage.setItem("lang", browserLang);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const translations = {
    en: {
      nav: [
        { label: "Home", id: "home" },
        { label: "Products", id: "products" },
        { label: "About", id: "about" },
        { label: "Images", id: "images" },
        { label: "Contact", id: "contact" },
      ],
      welcome: "Welcome to Gävle Skidfabrik",
      subtitle: "Crafting high-quality skis in Gävle, Sweden — combining tradition with innovation.",
      explore: "Explore Products",
      products: "Our Skis",
      productList: ["Touring Skis", "Alpine Skis", "Custom Skis"],
      productDesc: (p) => `High-quality ${p.toLowerCase()} made for performance and durability.`,
      about: "About Us",
      aboutText:
        "Founded in Gävle, we are passionate ski builders who believe in combining Scandinavian craftsmanship with cutting-edge design. Every ski is handmade with precision and care.",
      gallery: "Gallery",
      contact: "Contact Us",
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
      send: "Send Message",
      success: "Thank you for your message! We will get back to you soon.",
      errorName: "Please enter your name.",
      errorEmail: "Please enter a valid email address.",
      errorMessage: "Please enter your message.",
      copyright: "All rights reserved.",
      flag: "🇬🇧"
    },
    sv: {
      nav: [
        { label: "Hem", id: "hem" },
        { label: "Produkter", id: "produkter" },
        { label: "Om oss", id: "om-oss" },
        { label: "Bilder", id: "bilder" },
        { label: "Kontakt", id: "kontakt" },
      ],
      welcome: "Välkommen till Gävle Skidfabrik",
      subtitle: "Vi tillverkar skidor av hög kvalitet i Gävle — där tradition möter innovation.",
      explore: "Utforska Produkter",
      products: "Våra Skidor",
      productList: ["Turskidor", "Alpinskidor", "Specialtillverkade Skidor"],
      productDesc: (p) => `Högkvalitativa ${p.toLowerCase()} för prestanda och hållbarhet.`,
      about: "Om oss",
      aboutText:
        "Grundat i Gävle, vi är passionerade skidbyggare som kombinerar skandinaviskt hantverk med modern design. Varje skida tillverkas för hand med precision och omsorg.",
      gallery: "Galleri",
      contact: "Kontakta oss",
      name: "Ditt namn",
      email: "Din e-post",
      message: "Ditt meddelande",
      send: "Skicka Meddelande",
      success: "Tack för ditt meddelande! Vi återkommer snart.",
      errorName: "Ange ditt namn.",
      errorEmail: "Ange en giltig e-postadress.",
      errorMessage: "Ange ditt meddelande.",
      copyright: "Alla rättigheter förbehållna.",
      flag: "🇸🇪"
    },
  };

  const t = translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    let newErrors = {};
    if (!name) newErrors.name = t.errorName;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = t.errorEmail;
    if (!message) newErrors.message = t.errorMessage;

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const scrollToProducts = () => {
    const productsSection = document.getElementById(t.nav[1].id);
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLanguageChange = (e) => {
    setLang(e.target.value);
    setMenuOpen(false); // Close menu after switching language
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Gävle Skidfabrik</h1>
        <nav className="hidden md:flex space-x-6">
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-blue-600">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span>{t.flag}</span>
            <select value={lang} onChange={handleLanguageChange} className="border rounded px-2 py-1">
              <option value="en">EN</option>
              <option value="sv">SV</option>
            </select>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex flex-col bg-white shadow-md px-6 py-4 space-y-4"
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}

      {/* Home Section */}
      <section id={t.nav[0].id} className="text-center py-20 bg-gradient-to-r from-blue-200 to-blue-50">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-4"
        >
          {t.welcome}
        </motion.h2>
        <p className="max-w-xl mx-auto text-lg">{t.subtitle}</p>
        <Button className="mt-6" onClick={scrollToProducts}>{t.explore}</Button>
      </section>

      {/* Products Section */}
      <section id={t.nav[1].id} className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">{t.products}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {t.productList.map((product) => (
            <Card key={product} className="rounded-2xl shadow-lg hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">{product}</h3>
                <p>{t.productDesc(product)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id={t.nav[2].id} className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">{t.about}</h2>
        <p className="max-w-3xl mx-auto text-center text-lg">{t.aboutText}</p>
      </section>

      {/* Images Section */}
      <section id={t.nav[3].id} className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">{t.gallery}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.img
              key={i}
              src={`https://source.unsplash.com/random/400x300/?ski,${i}`}
              alt={`Ski ${i}`}
              className="rounded-2xl shadow-md hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id={t.nav[4].id} className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">{t.contact}</h2>
        {submitted ? (
          <p className="text-center text-green-600 font-medium">{t.success}</p>
        ) : (
          <form className="max-w-xl mx-auto grid gap-4" onSubmit={handleSubmit}>
            <div>
              <input name="name" type="text" placeholder={t.name} className="p-3 border rounded-xl w-full" />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <input name="email" type="email" placeholder={t.email} className="p-3 border rounded-xl w-full" />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <textarea name="message" placeholder={t.message} className="p-3 border rounded-xl h-32 w-full" />
              {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
            </div>
            <Button type="submit">{t.send}</Button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white shadow-inner mt-10">
        <p>© {new Date().getFullYear()} Gävle Skidfabrik. {t.copyright}</p>
      </footer>
    </div>
  );
}
