import SiteButton from "@/components/v2/SiteButton";

interface CtaBandProps {
  heading?: string;
  copy?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export default function CtaBand({
  heading = "Let's make your data work harder.",
  copy = "Talk to HISS about your operational challenges.",
  buttonLabel = "Contact us",
  buttonHref = "/contact-us",
}: CtaBandProps) {
  return (
    <section className="bg-hiss-blue py-11 text-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-[25px] px-[5%] sm:flex-row sm:items-center">
        <div>
          <h2 className="m-0 text-[clamp(25px,3vw,37px)] font-[650] leading-[1.2]">{heading}</h2>
          <p className="mt-2 text-[#dcecf8]">{copy}</p>
        </div>
        <SiteButton href={buttonHref} label={buttonLabel} variant="outline" />
      </div>
    </section>
  );
}
