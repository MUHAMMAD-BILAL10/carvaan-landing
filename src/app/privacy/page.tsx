import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Carvaan Privacy Policy - How we collect, use, and safeguard your personal data.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-24">
        <main className="max-w-3xl mx-auto px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted mb-8">Last updated: December 2025</p>

          {/* Introduction */}
          <div className="bg-accent/5 border border-accent/10 rounded-xl p-6 mb-10">
            <h2 className="text-lg font-semibold mb-2">Your Privacy Matters</h2>
            <p className="text-muted leading-relaxed">
              At Carvaan, we are committed to protecting your privacy and
              ensuring the security of your personal information. This Privacy
              Policy explains how we collect, use, and safeguard your data.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              1. Information We Collect
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              We collect the following types of information to provide and
              improve our carpooling services:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    Personal Information
                  </strong>{" "}
                  — Name, email, phone number, university details, and CNIC for
                  identity verification
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    Verification Documents
                  </strong>{" "}
                  — University ID card, driving license (for drivers), and
                  vehicle registration
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">Location Data</strong> —
                  Real-time location for ride matching, pickup points, and route
                  optimization
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    Communication Data
                  </strong>{" "}
                  — In-app messages between users for ride coordination
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    Device Information
                  </strong>{" "}
                  — Device type, operating system, and app usage analytics
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              Your information is used for the following purposes:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Verifying your identity as a university student
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Matching you with suitable drivers or passengers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Facilitating communication between ride participants
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Ensuring safety and security of all users
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Improving our services and user experience
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Sending important notifications about your rides
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              3. Data Storage & Security
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              We take the security of your data seriously:
            </p>
            <div className="bg-surface rounded-xl border border-border p-5 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-green-500 mt-0.5">&#x1f512;</span>
                <div>
                  <p className="font-medium text-sm">Encrypted Storage</p>
                  <p className="text-muted text-sm">
                    All personal data is encrypted at rest and in transit
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 mt-0.5">&#x1f5a5;</span>
                <div>
                  <p className="font-medium text-sm">Secure Servers</p>
                  <p className="text-muted text-sm">
                    Data stored on secure cloud infrastructure
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 mt-0.5">&#x1f511;</span>
                <div>
                  <p className="font-medium text-sm">Access Control</p>
                  <p className="text-muted text-sm">
                    Strict access controls limit who can view your data
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              4. Information Sharing
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              We share your information only in the following circumstances:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    With ride participants:
                  </strong>{" "}
                  Limited profile info (name, rating, photo) is shared with
                  matched drivers/passengers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    For safety purposes:
                  </strong>{" "}
                  In case of emergencies or safety incidents
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  <strong className="text-foreground">
                    Legal requirements:
                  </strong>{" "}
                  When required by law or to protect our legal rights
                </span>
              </li>
            </ul>
            <div className="bg-green-500/5 border border-green-500/10 rounded-xl p-4 flex items-start gap-3">
              <span className="text-green-500 shrink-0">&#x2705;</span>
              <p className="text-green-700 dark:text-green-400 text-sm">
                We do NOT sell your personal information to third parties for
                marketing purposes.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">5. Your Rights</h2>
            <p className="text-muted leading-relaxed mb-4">
              You have the following rights regarding your personal data:
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface rounded-xl border border-border p-4 text-center">
                <p className="font-medium text-sm">Access your data</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4 text-center">
                <p className="font-medium text-sm">Update your info</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4 text-center">
                <p className="font-medium text-sm">Delete account</p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4 text-center">
                <p className="font-medium text-sm">Export your data</p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">6. Location Data</h2>
            <p className="text-muted leading-relaxed mb-4">
              Location data is essential for our carpooling service:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span className="text-muted">
                  Location is collected only when the app is in use
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span className="text-muted">
                  Used for finding nearby rides and showing your position to
                  matched users
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span className="text-muted">
                  You can disable location access in your device settings
                </span>
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">7. Data Retention</h2>
            <p className="text-muted leading-relaxed mb-4">
              We retain your data for the following periods:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Account data: Until you delete your account
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Ride history: 2 years for service improvement
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Chat messages: 90 days after ride completion
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Verification documents: Duration of account plus 1 year
                </span>
              </li>
            </ul>
          </section>

          {/* Section 8 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              8. Children&apos;s Privacy
            </h2>
            <p className="text-muted leading-relaxed">
              Carvaan is intended for users who are at least 18 years old and
              enrolled in a university. We do not knowingly collect personal
              information from anyone under 18 years of age. If we learn that we
              have collected personal information from a child under 18, we will
              delete that information promptly.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">9. Policy Updates</h2>
            <p className="text-muted leading-relaxed">
              We may update this Privacy Policy from time to time. We will
              notify you of any material changes by posting the new Privacy
              Policy on this page and updating the &quot;Last updated&quot;
              date. We encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">10. Contact Us</h2>
            <p className="text-muted leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="bg-surface rounded-xl border border-border p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-accent">&#x2709;</span>
                <span className="text-sm">carvaan.admin@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-accent">&#x1f4cd;</span>
                <span className="text-sm">Karachi, Pakistan</span>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
