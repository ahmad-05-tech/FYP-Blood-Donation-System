import ContactSwiper from '@/features/contact/ContactSwiper';
import GetInTouch from '@/features/contact/GetInTouch';
import LocationSection from '@/features/contact/LocationSection';
import ContactCTA from '@/features/contact/ContactCTA';

export default function ContactPage() {
  return (
    <main>
      <ContactSwiper />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <GetInTouch />
        <LocationSection />
        <ContactCTA />
      </div>
    </main>
  );
}
