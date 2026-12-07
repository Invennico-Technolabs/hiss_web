"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";

const ACHIEVE_ITEMS = [
  "Intelligent Planning, Asset Intelligence or Bespoke Solutions",
  "Consultancy & Services",
  "Case study information",
  "General enquiries",
];

const AREAS_OF_INTEREST = [
  "Products",
  "Consultancy & Services",
  "Case Studies",
  "General Enquiry",
];

const ENQUIRY_TYPES = [
  "Request a Demo",
  "Discuss a Project",
  "Request More Information",
  "General Enquiry",
];

const SPECIFIC_OPTIONS = [
  "Intelligent Planning",
  "Asset Intelligence",
  "Bespoke Solutions",
  "Operational Excellence & Continuous Improvement",
  "Asset & Maintenance Management",
  "Safety, Quality & Management Systems",
  "Digital Transformation & Data Strategy",
  "Human Performance & Operational Risk",
  "Technical & Specialist Advisory",
  "Machine Performance Intelligence",
  "Smart Mapping & Operational Visibility",
  "Environmental Intelligence & Sand Mitigation",
];

interface FormValues {
  fullName: string;
  workEmail: string;
  organization: string;
  areaOfInterest: string;
  enquiryType: string;
  specificItem: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  workEmail: "",
  organization: "",
  areaOfInterest: "",
  enquiryType: "",
  specificItem: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactFormSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (nextValues: FormValues) => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!nextValues.fullName.trim()) nextErrors.fullName = "Required";
    if (!nextValues.workEmail.trim()) {
      nextErrors.workEmail = "Required";
    } else if (!EMAIL_REGEX.test(nextValues.workEmail.trim())) {
      nextErrors.workEmail = "Please enter a valid work email";
    }
    if (!nextValues.organization.trim()) nextErrors.organization = "Required";
    if (!nextValues.areaOfInterest) nextErrors.areaOfInterest = "Required";
    if (!nextValues.enquiryType) nextErrors.enquiryType = "Required";
    if (!nextValues.message.trim()) nextErrors.message = "Required";
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) {
      const updatedErrors = { ...errors };
      delete updatedErrors[field];
      setErrors(updatedErrors);
    }
  };

  const handleEmailBlur = () => {
    if (values.workEmail.trim() && !EMAIL_REGEX.test(values.workEmail.trim())) {
      setErrors((prev) => ({
        ...prev,
        workEmail: "Please enter a valid work email",
      }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  const baseInputClass =
    "h-[46px] w-full rounded-[10px] border bg-white px-4 text-[14px] text-[#061426] placeholder:text-[#9CA3AF] focus:outline-none transition-colors";

  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div className="flex flex-col justify-between rounded-[20px] bg-[#ECEFF3] p-8 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-2 w-2 rotate-45 bg-[#008FDB]"
                  aria-hidden="true"
                />
                <span className="h-px w-8 bg-[#008FDB]" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#061426] sm:text-[13px]">
                  Contact
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
                Let&apos;s Build Something
                <br />
                <span className="text-[#008FDB]">Better</span>.
              </h1>

              <p className="mt-6 text-[20px] font-[350] leading-[28px] tracking-normal text-[#061426]">
                Every great solution starts with understanding the challenge.
              </p>

              <p className="mt-4 text-[16px] font-[350] leading-[24px] tracking-normal text-[#656C75]">
                Whether you&apos;re interested in one of our products, exploring
                a bespoke development project, seeking consultancy support or
                requesting information about a case study, we&apos;d like to
                hear from you.
              </p>

              <h2 className="mt-7 text-[22px] font-[450] leading-[30px] tracking-normal text-[#061426] sm:text-[24px]">
                Tell us what you&apos;re trying to achieve.
              </h2>

              <ul className="mt-5 space-y-3.5">
                {ACHIEVE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.6] text-[#008FDB]" />
                    <span className="text-[16px] font-[350] leading-[24px] tracking-normal text-[#656C75]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[420px] flex-col items-start justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E6F4FC] text-[#008FDB]">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-2xl font-[450] text-[#061426]">
                  Enquiry Sent
                </h2>
                <p className="mt-2 max-w-[480px] text-[15px] leading-[24px] text-[#656C75]">
                  Thank you for reaching out. Our team has received your enquiry
                  and will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex h-[48px] items-center gap-3 rounded-full bg-[#061426] pl-6 pr-[5px] text-[15px] font-medium text-white transition-transform hover:scale-[1.02]"
                >
                  <span>Send Another Enquiry</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]">
                    <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                  </span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                    >
                      Full Name <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Your Name"
                      value={values.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className={`${baseInputClass} ${
                        errors.fullName
                          ? "border-[#FCA5A5] text-[#EF4444] focus:border-[#EF4444]"
                          : "border-[#E5E7EB] focus:border-[#008FDB]"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="workEmail"
                      className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                    >
                      Work Email <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="workEmail"
                        type="email"
                        placeholder="oliviauntitledui.com"
                        value={values.workEmail}
                        onChange={(e) =>
                          handleChange("workEmail", e.target.value)
                        }
                        onBlur={handleEmailBlur}
                        className={`${baseInputClass} pr-10 ${
                          !values.workEmail || errors.workEmail
                            ? "border-[#FDA29B] text-[#F04438] placeholder:text-[#F04438] focus:border-[#F04438]"
                            : "border-[#E5E7EB] focus:border-[#008FDB]"
                        }`}
                      />
                      {(!values.workEmail || errors.workEmail) && (
                        <AlertCircle
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F04438]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="organization"
                    className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                  >
                    Organization <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                  </label>
                  <input
                    id="organization"
                    type="text"
                    placeholder="Company or Organization"
                    value={values.organization}
                    onChange={(e) =>
                      handleChange("organization", e.target.value)
                    }
                    className={`${baseInputClass} ${
                      errors.organization
                        ? "border-[#FCA5A5] focus:border-[#EF4444]"
                        : "border-[#E5E7EB] focus:border-[#008FDB]"
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="areaOfInterest"
                      className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                    >
                      Area of Interest <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="areaOfInterest"
                        value={values.areaOfInterest}
                        onChange={(e) =>
                          handleChange("areaOfInterest", e.target.value)
                        }
                        className={`${baseInputClass} appearance-none pr-10 ${
                          values.areaOfInterest
                            ? "text-[#061426]"
                            : "text-[#656C75]"
                        } ${
                          errors.areaOfInterest
                            ? "border-[#FCA5A5] focus:border-[#EF4444]"
                            : "border-[#E5E7EB] focus:border-[#008FDB]"
                        }`}
                      >
                        <option value="">Select Area of Interest</option>
                        {AREAS_OF_INTEREST.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#061426]" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiryType"
                      className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                    >
                      Enquiry Type <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="enquiryType"
                        value={values.enquiryType}
                        onChange={(e) =>
                          handleChange("enquiryType", e.target.value)
                        }
                        className={`${baseInputClass} appearance-none pr-10 ${
                          values.enquiryType
                            ? "text-[#061426]"
                            : "text-[#656C75]"
                        } ${
                          errors.enquiryType
                            ? "border-[#FCA5A5] focus:border-[#EF4444]"
                            : "border-[#E5E7EB] focus:border-[#008FDB]"
                        }`}
                      >
                        <option value="">Select an Enquiry Type</option>
                        {ENQUIRY_TYPES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#061426]" />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="specificItem"
                    className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                  >
                    Specific Product / Service / Case Study
                  </label>
                  <div className="relative">
                    <select
                      id="specificItem"
                      value={values.specificItem}
                      onChange={(e) =>
                        handleChange("specificItem", e.target.value)
                      }
                      className={`${baseInputClass} appearance-none border-[#E5E7EB] pr-10 focus:border-[#008FDB] ${
                        values.specificItem
                          ? "text-[#061426]"
                          : "text-[#656C75]"
                      }`}
                    >
                      <option value="">Select Specific Service</option>
                      {SPECIFIC_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#061426]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[16px] font-medium leading-none tracking-normal text-[#061426]"
                  >
                    Message <span className="text-[16px] font-medium leading-none tracking-normal text-[#F04438]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Type your message here"
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`w-full rounded-[10px] border bg-white p-4 text-[14px] text-[#061426] placeholder:text-[#9CA3AF] focus:outline-none transition-colors ${
                      errors.message
                        ? "border-[#FCA5A5] focus:border-[#EF4444]"
                        : "border-[#E5E7EB] focus:border-[#008FDB]"
                    }`}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-[50px] cursor-pointer items-center gap-4 rounded-full bg-[#061426] pl-6 pr-[5px] text-[15px] font-medium text-white transition-transform hover:scale-[1.02]"
                  >
                    <span>Send Enquiry</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]">
                      <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
