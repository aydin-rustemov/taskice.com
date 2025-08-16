// app/[lang]/page.tsx
import Features from "@/components/LandingPage/Features/Features";
import Footer from "@/components/LandingPage/Footer/Footer";
import Hero from "@/components/LandingPage/Hero/Hero";
import InstallButton from "@/components/LandingPage/InstallButton/InstallButton";
import Navbar from "@/components/LandingPage/Navbar/Navbar";
import Subscribtion from "@/components/LandingPage/Subscription/Subscribtion";
import Testimonials from "@/components/LandingPage/Testimonials/Testimonials";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div>
      <Subscribtion dict={dict.home.subscribe} />
      <InstallButton />
      <Navbar dict={dict.home.navbar} />
      <Hero dict={dict.home.hero} />
      <Features dict={dict.home.features} />
      <Testimonials dict={dict.home.testimonials} />
      <Footer dict={dict.home.footer} />
    </div>
  );
}
