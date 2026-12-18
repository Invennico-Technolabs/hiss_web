import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface ConsultancyService {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  /** Shortened text for the homepage card, followed by a "more" link. */
  summary: string;
  paragraphs: string[];
  bullets: string[];
}

export const CONSULTANCY_CARDS: ConsultancyService[] = [
  {
    id: "operational-excellence",
    icon: "/images/services-icons/icon-8/opration.svg",
    title: "Operational Excellence & Continuous Improvement",
    subtitle: "Improving the Way Organisations Work.",
    summary:
      "We work with clients to understand operational challenges, identify inefficiencies and develop practical improvements",
    paragraphs: [
      "We work with clients to understand operational challenges, identify inefficiencies and develop practical improvements.",
      "Our focus is on making processes more effective, improving performance and supporting sustainable change.",
    ],
    bullets: [
      "Operational performance reviews",
      "Process improvement and optimisation",
      "Continuous improvement programmes",
      "Operational efficiency and effectiveness",
      "Performance measurement and improvement",
    ],
  },
  {
    id: "asset-maintenance-management",
    icon: "/images/services-icons/icon-9/Frame.svg",
    title: "Asset & Maintenance Management",
    subtitle: "Making Better Decisions Across the Asset Lifecycle.",
    summary:
      "We support organisations in improving asset performance, maintenance strategies and operational decision-making",
    paragraphs: [
      "We support organisations in improving asset performance, maintenance strategies and operational decision-making.",
      "Combining industry experience with data-driven approaches, we help clients understand asset challenges and identify opportunities for improvement.",
    ],
    bullets: [
      "Asset management strategies",
      "Maintenance planning and optimisation",
      "Asset condition and performance analysis",
      "Maintenance effectiveness reviews",
      "Asset lifecycle considerations",
    ],
  },
  {
    id: "safety-quality-management-systems",
    icon: "/images/services-icons/icon-10/Frame.svg",
    title: "Safety, Quality & Management Systems",
    subtitle: "Practical Systems That Support Better Performance.",
    summary:
      "Effective management systems should support operations rather than create unnecessary administration",
    paragraphs: [
      "Effective management systems should support operations rather than create unnecessary administration.",
      "HISS provides consultancy to help organisations develop, review and improve management systems, processes and assurance arrangements.",
    ],
    bullets: [
      "Quality management systems",
      "Safety and environmental management processes",
      "Internal audits and operational assurance",
      "Document and process management",
      "ISO 9001, ISO 14001 and ISO 45001 alignment and improvement support",
    ],
  },
  {
    id: "digital-transformation-data-strategy",
    icon: "/images/services-icons/icon-11/Frame.svg",
    title: "Digital Transformation & Data Strategy",
    subtitle: "Turning Digital Opportunities into Practical Improvements.",
    summary:
      "We help organisations understand how technology and data can improve the way they operate. Our approach begins with understanding existing processes and information flows, identifying where",
    paragraphs: [
      "We help organisations understand how technology and data can improve the way they operate.",
      "Our approach begins with understanding existing processes and information flows, identifying where digital solutions can deliver meaningful value.",
    ],
    bullets: [
      "Digital transformation planning",
      "Operational data strategy",
      "Process digitalisation",
      "Systems and information integration planning",
      "Data management and reporting improvements",
    ],
  },
  {
    id: "human-performance-operational-risk",
    icon: "/images/services-icons/icon-12/Frame.svg",
    title: "Human Performance & Operational Risk",
    subtitle: "Understanding the Relationship Between People, Tasks and Risk.",
    summary:
      "We support organisations in understanding how task demands, competency requirements, fatigue considerations and human factors influence operational performance",
    paragraphs: [
      "People are central to safe and effective operations.",
      "We support organisations in understanding how task demands, competency requirements, fatigue considerations and human factors influence operational performance.",
    ],
    bullets: [
      "Human performance assessments",
      "Task-based operational risk",
      "Fatigue risk management",
      "Competency frameworks and requirements",
      "Operational learning and improvement",
    ],
  },
  {
    id: "technical-specialist-advisory",
    icon: "/images/services-icons/icon-13/Frame.svg",
    title: "Technical & Specialist Advisory",
    subtitle: "Experienced Support for Complex Challenges.",
    summary:
      "We work with organisations requiring specialist operational, engineering and technical expertise. Our approach is collaborative and focused on helping clients understand problems",
    paragraphs: [
      "We work with organisations requiring specialist operational, engineering and technical expertise.",
      "Our approach is collaborative and focused on helping clients understand problems, evaluate options and implement practical improvements.",
    ],
    bullets: [
      "Technical advisory support",
      "Operational and engineering reviews",
      "Specialist project support",
      "Independent assessments",
      "Technical process development",
    ],
  },
];

export default function ConsultancyServicesGrid() {
  return (
    <section id="services" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:min-h-[1864px] lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            Consultancy Services
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
          Expertise Beyond{" "}
          <span className="text-[#008FDB]">Technology</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {CONSULTANCY_CARDS.map((card) => (
            <article
              key={card.id}
              id={card.id}
              className="flex scroll-mt-28 flex-col justify-between rounded-[20px] bg-[#F5F6F7] p-7 sm:p-10"
            >
              <div>
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />

                <h3 className="mt-6 text-[20px] font-medium leading-[34px] tracking-[0.01em] text-black">
                  {card.title}
                </h3>

                <p className="mt-2 text-[16px] font-[450] leading-[22px] tracking-[0.01em] text-[#008FDB]">
                  {card.subtitle}
                </p>

                <div className="mt-4 space-y-3 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  {card.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>

                <ul className="mt-6 space-y-3">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 stroke-[1.6] text-[#008FDB]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact-us"
                  className="inline-flex w-fit items-center gap-2.5 text-[15px] font-medium leading-[24px] text-[#008FDB] transition-opacity hover:opacity-80"
                >
                  <span>Discuss This Service</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
