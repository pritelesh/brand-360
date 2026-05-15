import ContactHero from "@/components/Pages/Contact/ContactHero/ContactHero";
import ContactForm from "@/components/Pages/Contact/ContactForm/ContactForm";
import ContactInfo from "@/components/Pages/Contact/ContactInfo/ContactInfo";
import FAQ from "@/components/Pages/Contact/FAQ/FAQ";
import GetInTouch from "@/components/Pages/Contact/GetInTouch/GetInTouch";

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <FAQ />
      <GetInTouch />
    </div>
  );
}
