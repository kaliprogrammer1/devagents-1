import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — DevAgents",
  description: "Read the Terms and Conditions governing the use of DevAgents platform and services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f5f5ff] to-[#f0f0ff] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-2">
          Terms & Conditions
        </h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: February 9, 2026</p>

        <div className="space-y-10 text-[15px] text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using DevAgents (&ldquo;the Service&rdquo;), you agree to be bound by these Terms and Conditions (&ldquo;Terms&rdquo;). If you do not agree to these Terms, you must not use the Service. These Terms constitute a legally binding agreement between you and DevAgents.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">2. Eligibility</h2>
            <p>
              You must be at least 16 years of age to use the Service. By creating an account, you represent and warrant that you meet this requirement and that the information you provide is accurate and complete.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">3. Account Registration</h2>
            <p>
              To access certain features, you must create an account. You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">4. Service Description</h2>
            <p>
              DevAgents provides AI-powered software engineering agents that assist with code generation, architecture design, debugging, deployment, and related development tasks. The Service includes free and paid subscription tiers, each with defined token allocations and feature access.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">5. Subscriptions and Payment</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Paid subscriptions are billed monthly in advance. Prices are as listed on our pricing page at the time of purchase.</li>
              <li>All payments are processed securely through Stripe. By subscribing, you authorize us to charge your designated payment method on a recurring basis.</li>
              <li>Token allocations reset at the beginning of each billing cycle. Unused tokens do not roll over to the next period.</li>
              <li>You may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period.</li>
              <li>We reserve the right to modify pricing with 30 days&apos; prior notice. Existing subscribers will be notified via email.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">6. Acceptable Use</h2>
            <p className="mb-3">You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use the Service for any unlawful purpose or in violation of any applicable laws.</li>
              <li>Generate malicious code, malware, or content intended to harm others.</li>
              <li>Attempt to gain unauthorized access to the Service, other accounts, or our systems.</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Service.</li>
              <li>Use the Service to build a competing product or service.</li>
              <li>Share your account credentials with third parties or allow multiple users to access a single account.</li>
              <li>Abuse token allocations through automated or scripted requests designed to circumvent usage limits.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">7. Intellectual Property</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-800">Your Content:</strong> You retain ownership of the code and content you input into the Service. By using the Service, you grant us a limited license to process your inputs solely for the purpose of providing the Service.
              </li>
              <li>
                <strong className="text-gray-800">Generated Output:</strong> Code and content generated by DevAgents agents is provided to you for your use. However, similar outputs may be generated for other users. We make no guarantees of exclusivity.
              </li>
              <li>
                <strong className="text-gray-800">Our Property:</strong> The Service, its design, features, branding, and underlying technology are the intellectual property of DevAgents and are protected by applicable laws.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">8. Disclaimer of Warranties</h2>
            <p>
              The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or that AI-generated code will be free of bugs, vulnerabilities, or suitable for any particular purpose. You are solely responsible for reviewing and testing any code produced by the Service before deploying it in production environments.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">9. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, DevAgents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities, arising from your use of the Service. Our total liability for any claim shall not exceed the amount you paid us in the twelve (12) months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">10. Termination</h2>
            <p>
              We may suspend or terminate your access to the Service at any time, with or without cause, including for violation of these Terms. Upon termination, your right to use the Service ceases immediately. Provisions that by their nature should survive termination (including intellectual property, disclaimers, and limitations of liability) will remain in effect.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">11. Modifications to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Material changes will be communicated via email or through the Service. Your continued use of the Service after such changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">12. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from these Terms or the Service shall be resolved through binding arbitration, unless otherwise required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">13. Contact</h2>
            <p>
              For any questions regarding these Terms, please contact us at:
            </p>
            <p className="mt-2">
              <a href="mailto:legal@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">legal@devagents.ai</a>
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex items-center justify-between text-[13px] text-gray-400">
          <span>DevAgents</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
            <Link href="/refund" className="hover:text-gray-600 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
