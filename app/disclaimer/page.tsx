import LegalPageShell from "@/components/v2/LegalPageShell";

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      slug="disclaimer"
      activeItem="Disclaimer"
      breadcrumbLabel="Disclaimer"
      defaultTitle="Disclaimer"
      defaultDescription="Important information about the content on hisstech.co."
      fallback={
        <>
          <p className="text-sm text-hiss-muted">Last updated: 23 December 2026</p>

          <h2>General information only</h2>
          <p>
            The content on hisstech.co, including articles in our Insights section, is general information
            about HISS and our work. It is not engineering, safety, legal or other professional advice, and
            it does not take account of your circumstances. Do not rely on it to make operational or safety
            decisions; take advice specific to your situation.
          </p>

          <h2>Examples and images</h2>
          <p>
            Scenarios, examples and images on this site illustrate how our products and services can be
            used. They are representative, not records of specific projects or customers, and any figures
            or dashboards shown are illustrative. Client names are not used without permission.
          </p>

          <h2>Products and availability</h2>
          <p>
            Product descriptions summarise current or planned capabilities. Features, modules and
            availability, including modules marked &ldquo;Coming soon&rdquo;, may change without notice.
            What we supply, and on what terms, is set out only in a signed agreement.
          </p>

          <h2>Trade marks</h2>
          <p>
            HISS and the HISS logo are trade marks of Heavy Industry Safety Solutions Ltd. Other names and
            logos on this site belong to their respective owners.
          </p>

          <h2>Contact</h2>
          <p>
            <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a>
          </p>
        </>
      }
    />
  );
}
