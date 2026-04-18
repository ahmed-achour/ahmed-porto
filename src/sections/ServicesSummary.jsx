import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useTranslation } from 'react-i18next'; // Add this import

gsap.registerPlugin(ScrollTrigger);

const ServiceSummary = () => {
  const { t } = useTranslation(); // Add this hook

  useGSAP(() => {
    gsap.to("#title-service-1", {
      xPercent: 20,
      scrollTrigger: {
        target: "#title-service-1",
        scrub: true,
      },
    });
    gsap.to("#title-service-2", {
      xPercent: -30,
      scrollTrigger: {
        target: "#title-service-2",
        scrub: true,
      },
    });
    gsap.to("#title-service-3", {
      xPercent: 100,
      scrollTrigger: {
        target: "#title-service-3",
        scrub: true,
      },
    });
    gsap.to("#title-service-4", {
      xPercent: -100,
      scrollTrigger: {
        target: "#title-service-4",
        scrub: true,
      },
    });
  });
  
  return (
    <section className="mt-20 overflow-hidden font-light leading-snug text-center mb-42 contact-text-responsive">
      <div id="title-service-1">
        <p>{t('servicesSummary.architecture')}</p> {/* Updated */}
      </div>
      <div
        id="title-service-2"
        className="flex items-center justify-center gap-3 translate-x-36"
      >
        <p className="font-normal">{t('servicesSummary.development')}</p> {/* Updated */}
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p>{t('servicesSummary.deployment')}</p> {/* Updated */}
      </div>
      <div
        id="title-service-3"
        className="flex items-center justify-center gap-3 -translate-x-200"
      >
        <p>{t('servicesSummary.apis')}</p> {/* Updated */}
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p className="italic">{t('servicesSummary.frontends')}</p> {/* Updated */}
      </div>
      <div
        id="title-service-4"
        className="flex items-center justify-center gap-3 translate-x-208"
      >
        <p>{t('servicesSummary.databases')}</p> {/* Updated */}
        <div className="w-10 h-1 md:w-32 bg-gold" />
        <p>{t('servicesSummary.scalability')}</p> {/* Updated */}
      </div>
    </section>
  );
};

export default ServiceSummary;