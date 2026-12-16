import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" stickyOnScroll={true} />

      <section className="w-full bg-white px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="mx-auto w-full max-w-[900px]">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-[14px] text-[#656C75]">
            <Link href="/" className="hover:text-[#656C75]">
              Home
            </Link>
            <span className="text-[#CBD5E1]">/</span>
            <span className="text-[#008FDB]">Terms & Conditions</span>
          </nav>

          {/* Title */}
          <h1 className="text-4xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-5xl lg:text-[44px]">
            Terms & Conditions
          </h1>

          {/* Effective Date */}
          <p className="mt-4 text-[16px] text-[#061426]">
            Effective Date: January 1, 2027
          </p>

          {/* Introduction Paragraph */}
          <p className="mt-6 text-[16px] text-[#656C75]">
            Welcome to HISS. By accessing or using this website, you agree to comply
            with the following Terms & Conditions. Please read them carefully before
            using our website.
          </p>

          {/* Content */}
          <div className="mt-12 space-y-8 text-[16px] leading-[28px] text-[#656C75]">
            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                1. Intellectual Property
              </h2>
              <p className="text-justify">
                All website content, including text, graphics, logos and other
                materials, belongs to HISS or its respective owners and may not be
                reproduced without permission.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                2. Information Accuracy
              </h2>
              <p className="text-justify">
                We aim to provide accurate and up-to-date information. However,
                website content is provided for general informational purposes and may
                change without notice.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                3. Product & Service Information
              </h2>
              <p className="text-justify">
                Information about HISS products, platforms and services does not
                constitute a binding offer unless formally agreed through a separate
                agreement.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                4. Third-Party Links
              </h2>
              <p className="text-justify">
                Our website may contain links to external websites. HISS is not
                responsible for their content, availability or privacy practices.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                5. Limitation of Liability
              </h2>
              <p className="text-justify">
                HISS shall not be held liable for losses arising from the use of, or
                inability to access, this website, subject to applicable law.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                6. Changes to These Terms
              </h2>
              <p className="text-justify">
                HISS reserves the right to update or modify these Terms & Conditions
                at any time. Continued use of the website indicates acceptance of the
                updated terms.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                Website Usage
              </h2>
              <p className="text-justify">
                You agree to use this website only for lawful purposes and in a manner
                that does not affect its functionality or security.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                Policy Updates
              </h2>
              <p className="text-justify">
                We may revise this Privacy Policy as our practices or requirements
                change. We&apos;ll publish the latest version on our website so you can
                review any updates.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                Third-Party Links
              </h2>
              <p className="text-justify">
                Our website may link to third-party websites for your convenience.
                Those sites are managed independently, and their own privacy policies
                explain how they handle information.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                Scope of This Policy
              </h2>
              <p className="text-justify">
                This policy covers how HISS handles information collected through our
                website and related communications, including enquiries and other
                messages you send to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
