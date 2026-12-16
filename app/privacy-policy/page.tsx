import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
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
            <span className="text-[#008FDB]">Privacy Policy</span>
          </nav>

          {/* Title */}
          <h1 className="text-4xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-5xl lg:text-[44px]">
            Privacy Policy
          </h1>

          {/* Effective Date */}
          <p className="mt-4 text-[16px] text-[#061426]">
            Effective Date: January 1, 2027
          </p>

          {/* Introduction Paragraph */}
          <p className="mt-6 text-[16px] text-[#656C75]">
            At HISS, we value your privacy and are committed to handling your
            personal information responsibly. This policy explains what information
            we collect, how we use it and how we protect it.
          </p>

          {/* Content */}
          <div className="mt-12 space-y-8 text-[16px] leading-[28px] text-[#656C75]">
            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                1. How We Use Your Information
              </h2>
              <p className="text-justify">
                We use the information you share to answer your enquiries, deliver the
                services you request, improve our website and keep you informed about
                relevant updates.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                2. Information Sharing
              </h2>
              <p className="text-justify">
                We never sell your personal information. When needed to run our
                services, we may share it with trusted providers who help us operate our
                website and support our work.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                3. Data Security
              </h2>
              <p className="text-justify">
                We use appropriate technical and organisational safeguards to help
                protect personal information from unauthorised access, accidental loss,
                misuse or disclosure.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                4. Cookies & Website Usage
              </h2>
              <p className="text-justify">
                Our website may use cookies and similar technologies to support
                essential features, improve your browsing experience and understand how
                visitors use our content.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                5. Data Retention
              </h2>
              <p className="text-justify">
                We keep personal information only for as long as it is needed for the
                purpose it was collected, or for the period required to meet applicable
                legal obligations.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                6. Contact & Enquiries
              </h2>
              <p className="text-justify">
                If you have questions about this Privacy Policy or would like to know
                more about how we handle your information, please get in touch through
                our Contact page.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                7. Your Choices
              </h2>
              <p className="text-justify">
                When contacting us, you can decide what information to share. Please
                note that we may need certain details to understand your enquiry and
                provide a helpful response.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                8. Policy Updates
              </h2>
              <p className="text-justify">
                We may revise this Privacy Policy as our practices or requirements
                change. We&apos;ll publish the latest version on our website so you can
                review any updates.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                9. Third-Party Links
              </h2>
              <p className="text-justify">
                Our website may link to third-party websites for your convenience.
                Those sites are managed independently, and their own privacy policies
                explain how they handle information.
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-[24px] font-medium text-[#061426]">
                10. Scope of This Policy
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
