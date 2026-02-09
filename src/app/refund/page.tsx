import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — DevAgents",
  description: "Understand our refund policy for DevAgents subscriptions and paid services.",
};

export default function RefundPolicyPage() {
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
          Refund Policy
        </h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: February 9, 2026</p>

        <div className="space-y-10 text-[15px] text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">1. Overview</h2>
            <p>
              At DevAgents, we strive to deliver a high-quality AI-powered development platform. We understand that circumstances may arise where a refund is warranted. This policy outlines the conditions under which refunds are granted for our paid subscription plans.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">2. Eligibility for Refunds</h2>
            <p className="mb-3">You may be eligible for a refund under the following conditions:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-800">Within 7 Days of Initial Purchase:</strong> If you are unsatisfied with the Service within the first 7 days of your initial subscription purchase, you may request a full refund. This applies only to first-time subscribers.
              </li>
              <li>
                <strong className="text-gray-800">Service Outage:</strong> If the Service experiences a material outage lasting more than 72 consecutive hours during your billing period, you may request a prorated refund for the affected period.
              </li>
              <li>
                <strong className="text-gray-800">Billing Errors:</strong> If you were charged incorrectly (e.g., duplicate charges, wrong plan amount), we will issue a full refund for the erroneous charge.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">3. Non-Refundable Items</h2>
            <p className="mb-3">The following are not eligible for refunds:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Subscription fees after the 7-day initial purchase window has passed, unless due to service outage or billing error.</li>
              <li>Partially used billing periods after voluntary cancellation. When you cancel, you retain access until the end of your current billing period, but no prorated refund is issued.</li>
              <li>Token consumption. Once tokens have been used, they are non-refundable regardless of the output quality.</li>
              <li>Plan downgrades. If you downgrade to a lower tier mid-cycle, the difference is not refunded.</li>
              <li>Free tier accounts.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">4. How to Request a Refund</h2>
            <p className="mb-3">To request a refund:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                Send an email to <a href="mailto:billing@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">billing@devagents.ai</a> with the subject line &ldquo;Refund Request.&rdquo;
              </li>
              <li>Include your account email, the date of the charge, and a brief explanation of the reason for your request.</li>
              <li>Our team will review your request within 5 business days and respond with a resolution.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">5. Refund Processing</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Approved refunds will be processed to your original payment method within 5-10 business days.</li>
              <li>Depending on your bank or card issuer, it may take an additional 5-10 business days for the refund to appear on your statement.</li>
              <li>Refunds are issued in the original currency of the transaction.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">6. Cancellation</h2>
            <p>
              You may cancel your subscription at any time from your account settings or by contacting us. Cancellation takes effect at the end of the current billing period. You will continue to have access to your plan&apos;s features until the period expires. No further charges will be made after cancellation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">7. Disputes</h2>
            <p>
              If you dispute a charge through your bank or credit card company before contacting us, we reserve the right to suspend your account pending resolution. We encourage you to reach out to us first so we can resolve the issue directly and promptly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">8. Changes to This Policy</h2>
            <p>
              We may update this Refund Policy from time to time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. Your continued use of the paid Service after changes constitutes acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-gray-900 mb-3">9. Contact</h2>
            <p>
              For any questions about refunds or billing, please contact:
            </p>
            <p className="mt-2">
              <a href="mailto:billing@devagents.ai" className="text-indigo-600 hover:text-indigo-700 underline">billing@devagents.ai</a>
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex items-center justify-between text-[13px] text-gray-400">
          <span>DevAgents</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
