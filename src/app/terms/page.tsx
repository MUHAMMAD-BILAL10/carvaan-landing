import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Carvaan Terms & Conditions - Rules and guidelines for using our carpooling platform.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-24">
        <main className="max-w-3xl mx-auto px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-sm text-muted mb-8">Last updated: December 2025</p>

          {/* Introduction */}
          <div className="bg-accent/5 border border-accent/10 rounded-xl p-6 mb-10">
            <p className="text-muted leading-relaxed">
              Welcome to Carvaan! These Terms and Conditions govern your use of
              our carpooling platform designed exclusively for university
              students in Pakistan. By using Carvaan, you agree to these terms.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-muted leading-relaxed">
              By creating an account or using the Carvaan app, you confirm that
              you are a registered university student and agree to be bound by
              these Terms and Conditions. If you do not agree with any part of
              these terms, please do not use our services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              2. Eligibility Requirements
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              To use Carvaan, you must:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Be a currently enrolled student at a recognized Pakistani
                  university
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">Be at least 18 years of age</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Provide valid university ID verification
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="text-muted">
                  Have a valid CNIC (Computerized National Identity Card)
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              3. Driver Requirements
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              If you wish to offer rides as a driver, you must additionally:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-green-500 shrink-0" />
                <span className="text-muted">
                  Possess a valid Pakistani driving license
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-green-500 shrink-0" />
                <span className="text-muted">
                  Have access to a roadworthy vehicle with valid registration
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-green-500 shrink-0" />
                <span className="text-muted">
                  Maintain valid vehicle insurance
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-green-500 shrink-0" />
                <span className="text-muted">
                  Complete the driver verification process
                </span>
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">4. User Conduct</h2>
            <p className="text-muted leading-relaxed mb-4">
              All users must adhere to the following conduct guidelines:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  Treat all users with respect and courtesy
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  Not engage in harassment, discrimination, or inappropriate
                  behavior
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  Provide accurate information in your profile
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  Honor ride commitments and communicate any changes promptly
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span className="text-muted">
                  Not use the platform for any illegal activities
                </span>
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              5. Ride Sharing & Payments
            </h2>
            <p className="text-muted leading-relaxed mb-3">
              Carvaan facilitates cost-sharing for rides between students. The
              fare displayed is an estimated contribution towards fuel and
              operational costs. Carvaan does not operate as a commercial
              transportation service.
            </p>
            <p className="text-muted leading-relaxed">
              Payment terms and methods will be agreed upon between drivers and
              passengers. Carvaan is not responsible for payment disputes
              between users.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">6. Safety Guidelines</h2>
            <p className="text-muted leading-relaxed mb-4">
              Your safety is our priority. We recommend:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Always verify the driver/passenger identity before the ride
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Share your ride details with a trusted friend or family member
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Follow traffic rules and wear seatbelts
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Report any safety concerns immediately through the app
                </span>
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              7. Limitation of Liability
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              Carvaan serves as a platform connecting students for carpooling.
              We are not responsible for:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Actions or conduct of users during or outside of rides
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Vehicle conditions, accidents, or damages
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">
                  Loss of personal belongings during rides
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                <span className="text-muted">Disputes between users</span>
              </li>
            </ul>
          </section>

          {/* Section 8 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              8. Account Termination
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              We reserve the right to suspend or terminate accounts that:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Violate these Terms and Conditions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Provide false or misleading information
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Engage in fraudulent or harmful activities
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-muted">
                  Receive multiple complaints from other users
                </span>
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">
              9. Modifications to Terms
            </h2>
            <p className="text-muted leading-relaxed">
              Carvaan reserves the right to modify these Terms and Conditions at
              any time. Users will be notified of significant changes through
              the app or email. Continued use of the platform after changes
              constitutes acceptance of the new terms.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">10. Contact Us</h2>
            <p className="text-muted leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please
              contact us at:
            </p>
            <div className="bg-surface rounded-xl border border-border p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-accent">&#x2709;</span>
                <span className="text-sm">carvaan.admin@gmail.com</span>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
