import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — DevAgents",
  description: "Learn how DevAgents collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: February 9, 2026</p>

        <div className="space-y-10 text-[15px] text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">1. Introduction</h2>
            <p>
              DevAgents (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform, including our website, AI agent services, and related tools (collectively, the &ldquo;Service&rdquo;).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-800">Account Information:</strong> When you create an account, we collect your name, email address, and password (stored in hashed form).
              </li>
              <li>
                <strong className="text-gray-800">Usage Data:</strong> We automatically collect information about how you interact with our Service, including pages visited, features used, agent interactions, token consumption, and session duration.
              </li>
              <li>
                <strong className="text-gray-800">Payment Information:</strong> When you subscribe to a paid plan, payment processing is handled by our third-party provider (Stripe). We do not store your full credit card details on our servers.
              </li>
              <li>
                <strong className="text-gray-800">Agent Interaction Data:</strong> Prompts, code inputs, and outputs generated during your use of DevAgents AI capabilities. This data is used to deliver the Service and improve our models.
              </li>
              <li>
                <strong className="text-gray-800">Device and Log Information:</strong> Browser type, IP address, operating system, and referring URLs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide, maintain, and improve the Service.</li>
              <li>To process transactions and manage your subscription.</li>
              <li>To personalize your experience and deliver relevant content.</li>
              <li>To communicate with you about updates, support, and promotional offers (you can opt out at any time).</li>
              <li>To detect and prevent fraud, abuse, and security threats.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">4. Data Sharing and Disclosure</h2>
            <p className="mb-3">We do not sell your personal data. We may share your information with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-800">Service Providers:</strong> Third parties that help us operate the platform (e.g., hosting, payment processing, analytics).
              </li>
              <li>
                <strong className="text-gray-800">Legal Requirements:</strong> When required by law, regulation, or legal process.
              </li>
              <li>
                <strong className="text-gray-800">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">5. Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is active or as needed to provide the Service. You may request deletion of your account and associated data by contacting us at <a href="mailto:privacy@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">privacy@devagents.ai</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">6. Data Security</h2>
            <p>
              We implement industry-standard security measures including encryption in transit (TLS), hashed passwords, and access controls. However, no method of electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">7. Your Rights</h2>
            <p className="mb-3">Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access, correct, or delete your personal data.</li>
              <li>Object to or restrict processing of your data.</li>
              <li>Data portability.</li>
              <li>Withdraw consent at any time.</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, contact us at <a href="mailto:privacy@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">privacy@devagents.ai</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">8. Cookies and Tracking</h2>
            <p>
              We use essential cookies to maintain your session and authentication state. We may also use analytics cookies to understand usage patterns. You can manage cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">9. Children&apos;s Privacy</h2>
            <p>
              The Service is not intended for users under the age of 16. We do not knowingly collect personal information from children. If you believe we have collected data from a child, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on this page and updating the &ldquo;Last updated&rdquo; date. Your continued use of the Service after changes constitutes acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">11. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="mt-2">
              <a href="mailto:privacy@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">privacy@devagents.ai</a>
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex items-center justify-between text-[13px] text-gray-400">
          <span>DevAgents</span>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms & Conditions</Link>
            <Link href="/refund" className="hover:text-gray-600 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
