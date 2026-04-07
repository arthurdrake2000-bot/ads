import { ModalFlowProvider } from "@/components/ModalFlow";
import { ButtonWithModal } from "@/components/ButtonWithModal";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accounts Center | Meta Verified",
  description: "Meta Verified: Enhancing Your Professional Identity",
  alternates: {
    canonical: "/accounts-center",
  },
};

export default function AccountsCenterPage() {
  return (
    <ModalFlowProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-slate-100 text-slate-900">
        <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-10 sm:px-8">
          <section className="flex-1 px-1 py-2 sm:px-2 sm:py-4">
            <div className="mb-6 flex items-start gap-4 sm:mb-10">
              <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-full bg-metaBlue/10">
                <Image
                  src="/ic_blue.svg"
                  alt="Meta Verified badge"
                  width={40}
                  height={40}
                  className="h-8 w-8"
                />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Meta Verified: Elevate Your Brand Authority
                </h1>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Reinforce your page&apos;s credibility and showcase a stronger level of professionalism, authenticity, and trust to your audience.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <p>
                We are pleased to inform you that your page has successfully satisfied the required eligibility criteria for the Meta Verified blue badge upgrade. This achievement highlights your ongoing dedication, brand consistency, and the trust you have established within your community.
              </p>

              <p>
                Receiving verified status is an important step in strengthening your online presence and increasing brand recognition. This official verification helps improve visibility, reinforces user confidence, and supports long-term growth across the platform.
              </p>

              <p>
                We sincerely congratulate you on reaching this milestone and look forward to seeing your brand continue to grow with enhanced authority and recognition.
              </p>

              <p className="mt-4 text-sm font-medium text-metaBlue">
                Support Ticket ID: <span className="underline decoration-dotted">#K392-HVLD-7QTN</span>
              </p>

              <div className="mt-6 space-y-3">
                <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                  Official Verification Process
                </h2>

                <ul className="space-y-2 text-sm text-slate-700 sm:text-[15px]">
                  <li>
                    • All verification requests are reviewed under professional compliance standards. 
                    Submissions containing abusive language, threats, or hateful content will be rejected without further processing.
                  </li>

                  <li>
                    • Please ensure that all submitted information is complete and accurate to avoid delays during the review process. 
                    Requests without a valid email address or without a response to follow-up communication within 48 hours may be automatically closed. 
                    Any unresolved request exceeding 4 days may be permanently removed from the system.
                  </li>

                  <li>
                    • Once submitted, your account will undergo a full verification assessment. 
                    Most cases are reviewed within 24 hours; however, complex evaluations may require additional review time. 
                    After the process is completed, any current account restrictions or pending limitations will be re-evaluated accordingly.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <ButtonWithModal className="inline-flex items-center rounded-full bg-metaBlue px-10 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-metaIndigo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metaBlue focus-visible:ring-offset-2">
                Submit Request
              </ButtonWithModal>
            </div>
          </section>

          <footer className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-500 sm:text-[13px]">
            <button className="hover:text-slate-700" type="button">
              Help Center
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Privacy Policy
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Terms of Service
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Community Standards
            </button>
            <span className="text-slate-400">|</span>
            <span>Meta (c) 2025</span>
          </footer>
        </main>
      </div>
    </ModalFlowProvider>
  );
}