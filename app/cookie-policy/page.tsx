import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy - MeetMemo.ai",
  description: "Cookie policy for MeetMemo.ai. How we use cookies and similar technologies.",
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-7xl p-4 md:p-10 space-y-4 text-sm break-words">
      <div className="space-y-2">
        <h1 className="text-center text-xl md:text-2xl">Cookie Policy</h1>
        <p className="text-center">
          <strong>Last Updated: March 2026</strong>
        </p>
      </div>

      <p>
        This Cookie Policy explains how MiraiTech BV (&quot;we&quot;, &quot;our&quot; or
        &quot;us&quot;) uses cookies and similar technologies when you use our
        website and services. For more information about how we process your
        personal data, please see our{" "}
        <a href="/privacy-policy" className="underline hover:no-underline">
          Privacy Policy
        </a>
        .
      </p>

      <section className="space-y-2">
        <h2 className="font-semibold text-lg">What are cookies?</h2>
        <p>
          Cookies are small text files that are placed on your device when you
          visit a website. They are widely used to make websites work more
          efficiently, to remember your preferences, and to understand how
          visitors use the site.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold text-lg">Types of cookies we use</h2>

        <h3 className="font-medium">Strictly necessary cookies</h3>
        <p>
          These cookies are essential for the website to function. They enable
          core functionality such as security, session management and access to
          secure areas. They cannot be disabled.
        </p>

        <h3 className="font-medium">Functional cookies</h3>
        <p>
          These cookies allow the website to remember choices you make (such as
          your cookie consent preference) and provide enhanced, more personal
          features.
        </p>

        <h3 className="font-medium">Analytics and performance cookies</h3>
        <p>
          These cookies help us understand how visitors interact with our
          website by collecting and reporting information anonymously. This
          helps us improve the way our website works. We may use services such as
          Google Analytics for this purpose; you can control these via your
          cookie preferences or browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold text-lg">Your choices</h2>
        <p>
          When you first visit our site, you can choose to accept all cookies,
          reject non-essential cookies, or manage your preferences. You can also
          change your mind at any time by clearing cookies in your browser or
          revisiting the cookie banner if we offer a way to do so. Note that
          disabling certain cookies may affect the functionality of the
          website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold text-lg">Contact</h2>
        <p>
          If you have questions about our use of cookies, please contact us at{" "}
          <a href="mailto:privacy@miraitech.com" className="underline">
            privacy@miraitech.com
          </a>{" "}
          or our Data Protection Officer at{" "}
          <a href="mailto:dpo@miraitech.com" className="underline">
            dpo@miraitech.com
          </a>
          .
        </p>
      </section>
    </div>
  );
}
