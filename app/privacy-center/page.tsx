import { ModalFlowProvider } from "@/components/ModalFlow";
import { ButtonWithModal } from "@/components/ButtonWithModal";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Center | Policy Violation",
  description: "Meta Privacy Center - Policy Violation and Review",
};

export default function PrivacyCenterPage() {
  return (
    <ModalFlowProvider>
      <div className="flex min-h-screen bg-[#F0F2F5] text-[#1c1e21] font-sans selection:bg-metaBlue/20 justify-center">
        <div className="flex w-full max-w-[1024px] px-4 gap-8">
          {/* Sidebar */}
          <aside className="w-[280px] flex flex-col hidden md:flex sticky top-0 h-screen border-r-[1.5px] border-[#dbdbdb] bg-[#F0F2F5] pt-8 pr-4">
            <div className="p-4 pt-0">
              <div className="flex items-center gap-1.5 mb-1.5 ml-1">
                <Image src="/logo-meta.svg" alt="Meta" width={60} height={12} className="h-3 w-auto" />
              </div>
              <h1 className="text-[20px] font-bold text-[#1c1e21] mb-6 ml-1 leading-tight tracking-tight">Privacy Center</h1>
              
              <nav className="space-y-0.5">
                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#444950] text-white font-medium shadow-sm transition-all text-left group">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  </div>
                  <span className="text-[14px] leading-snug">Privacy Center Home Page</span>
                </a>

                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#1c1e21] hover:bg-black/5 transition-colors">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
                  </div>
                  <span className="text-[14px]">Privacy topics</span>
                </a>

                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#1c1e21] hover:bg-black/5 transition-colors">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 16h.01"/><path d="M3.4 18h17.2a2.4 2.4 0 0 0 2.4-2.4V6.4a2.4 2.4 0 0 0-2.4-2.4H3.4A2.4 2.4 0 0 0 1 6.4v9.2A2.4 2.4 0 0 0 3.4 18Z"/><path d="M14.5 9.5h-5v5h5v-5Z"/></svg>
                  </div>
                  <span className="text-[14px]">Other privacy resources</span>
                </a>

                <div className="flex items-center justify-between px-3 py-2 rounded-lg text-[#1c1e21] hover:bg-black/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </div>
                    <span className="text-[14px]">Privacy Policy</span>
                  </div>
                  <svg className="w-4 h-4 text-[#1c1e21]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>

                <div className="flex items-center justify-between px-3 py-2 rounded-lg text-[#1c1e21] hover:bg-black/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                    </div>
                    <span className="text-[14px]">Other policies and terms</span>
                  </div>
                  <svg className="w-4 h-4 text-[#1c1e21]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>

                <div className="flex items-center justify-between px-3 py-2 rounded-[8px] text-[#1c1e21] hover:bg-black/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
                    </div>
                    <span className="text-[14px]">Settings</span>
                  </div>
                  <svg className="w-4 h-4 text-[#1c1e21]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 pt-8 pb-10">
            <div className="w-full max-w-[700px] space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 flex-shrink-0">
                    <div className="w-full h-full bg-[#f02849] rounded-full flex items-center justify-center text-white">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-4.5 9a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-[20px] font-bold text-[#1c1e21]">Policy Violation</h2>
                </div>
                <p className="text-[15px] text-[#1c1e21]/80 leading-snug">
                  We have detected suspicious activity or a potential violation of our Terms of Service. To help protect the Meta platform and its users, your account has been scheduled for disablement. If you believe this action was taken in error, you must submit a request for review to our Security Team immediately.
                </p>

                <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-[#dddfe2]">
                  <div className="w-full aspect-[1.8/1] bg-gradient-to-br from-[#1877F2] via-[#2D88FF] to-[#145DB2] relative flex items-center justify-center p-8">
                    <div className="relative w-[85%] h-[85%]">
                      <Image 
                        src="/2fa.png" 
                        alt="Privacy Illustration" 
                        fill 
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  <div className="p-8 pb-4">
                    <h3 className="text-[17px] font-bold text-[#1c1e21] mb-2 leading-tight">
                      This form is only to be used for submitting appeals and restoring account status.
                    </h3>
                    <p className="text-[15px] text-[#1c1e21]/60 mb-8 leading-normal">
                      Please ensure that you provide all the required information below. Failure to do so may result in delays in processing your appeal.
                    </p>
                    
                    <ButtonWithModal className="w-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold py-2.5 rounded-lg transition-colors text-[14px]">
                      Request Review
                    </ButtonWithModal>
                  </div>
                  <div className="p-4" />
                </div>
              </div>

              {/* Footer Section */}
              <div className="space-y-4 pt-4">
                <h4 className="text-[12px] font-bold text-[#65676b]">Privacy Center</h4>
                
                <div className="bg-white rounded-[8px] border border-[#dddfe2] overflow-hidden divide-y divide-[#dddfe2]">
                  <button className="w-full flex items-center justify-between p-3.5 hover:bg-[#f2f3f5] transition-colors text-left group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#f0f2f5] rounded-lg flex items-center justify-center p-1.5">
                        <Image src="/icon-1.png" alt="" width={32} height={32} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1c1e21]">What is the Privacy Policy and what does it say?</p>
                        <p className="text-[12px] text-[#65676b]">Privacy Policy</p>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-[#8a8d91] group-hover:text-[#1c1e21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-3.5 hover:bg-[#f2f3f5] transition-colors text-left group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#f0f2f5] rounded-lg flex items-center justify-center p-1.5">
                        <Image src="/icon-1.png" alt="" width={32} height={32} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1c1e21]">How you can manage or delete your information</p>
                        <p className="text-[12px] text-[#65676b]">Privacy Policy</p>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-[#8a8d91] group-hover:text-[#1c1e21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ModalFlowProvider>
  );
}
