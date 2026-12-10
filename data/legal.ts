import type { LegalSection } from "@/lib/types";

/**
 * Full legal text for the Privacy Policy and Terms of Use.
 * Items marked TODO need facts only the business owner knows (address, officer, city, retention period).
 * Have a qualified lawyer review both documents before launch.
 */

export const PRIVACY_POLICY = {
  title: "Privacy Policy",
  description: "How Rasim Labs collects, uses, stores and protects personal information on this website.",
  sections: [
    {
      heading: "1. Who we are",
      body: [
        "This website is operated by Rasim Labs (“we”, “us” or “our”), based in India. TODO: Add the registered or business address.",
        "For any question about this policy or your personal data, write to hello@rasimlabs.com.",
      ],
    },
    {
      heading: "2. Scope of this policy",
      body: [
        "This policy covers this website, including its pages, contact form and the features on it.",
        "Our software products have their own terms and privacy policies. Where a clinic, school, shop or other customer uses one of our products to store its own records, that customer is usually the one who decides how the data is used, and we process it on its behalf under a separate agreement.",
      ],
    },
    {
      heading: "3. Information we collect",
      body: [
        "Enquiry form: when you send an enquiry, we collect your name, email address, phone number, the type of business you run, and the message you write.",
        "Server and hosting logs: when you visit any page, our hosting provider automatically records basic technical information, such as your IP address, browser type, device type, the pages you visit and the time of the visit. These logs help keep the website secure and running.",
        "Browser storage: we save your light or dark theme choice in your browser’s local storage so the page can remember it. This choice never leaves your device.",
        "We do not ask for bank details, card numbers, passwords or government identity numbers on this website, and we do not take payments here.",
      ],
    },
    {
      heading: "4. Cookies, analytics and fonts",
      body: [
        "This website does not use advertising cookies or cross-site tracking. TODO: If you add analytics, list the tool here and explain how it is used.",
        "Fonts are served from our own website, so your browser does not send requests to third-party font servers when you load a page.",
        "Background sound on the homepage is generated in your browser when you choose to play it. It does not send any data to us.",
      ],
    },
    {
      heading: "5. How we use your information",
      body: [
        "We use the information you send us to reply to your enquiry, understand your needs, and arrange a consultation or demo.",
        "We use technical logs to protect the website, fix problems and keep it available.",
        "We do not use your enquiry details for marketing emails or sell them to anyone. If we ever want to send you marketing messages, we will ask for your separate consent first, and you can withdraw it at any time.",
      ],
    },
    {
      heading: "6. Your consent",
      body: [
        "We process the details you submit through the contact form on the basis of your consent, which you give when you press the submit button. You may withdraw your consent at any time by writing to hello@rasimlabs.com. Withdrawing consent does not affect processing that happened before you withdrew it. If you withdraw consent, we may not be able to reply to or continue your enquiry.",
      ],
    },
    {
      heading: "7. Sharing your information",
      body: [
        "We do not sell personal information.",
        "We share information only with service providers who help us run this website and handle enquiries, such as hosting, email and data storage providers. They may use your information only to provide their service to us, under written terms that require them to protect it.",
        "We may also disclose information if the law requires it, or to protect the rights, property or safety of Rasim Labs, our customers or the public.",
        "TODO: Name the hosting, email and storage providers you use before launch.",
      ],
    },
    {
      heading: "8. Storage and transfer outside India",
      body: [
        "Some of our service providers may store or process data outside India. Where this happens, we choose providers that maintain reasonable security safeguards and we require them to protect your information under contract. TODO: Confirm the storage location of each provider.",
      ],
    },
    {
      heading: "9. How long we keep information",
      body: [
        "We keep enquiry details only for as long as needed to respond to you, follow up on a consultation, and keep basic business records that the law requires. After that, we delete or anonymise them. TODO: Set the retention period, for example 12 months after the last contact.",
        "Server logs are kept for a short period needed for security and reliability. TODO: Set the log retention period.",
      ],
    },
    {
      heading: "10. Security",
      body: [
        "We use reasonable technical and organisational measures to protect the information we hold, including secure connections (HTTPS), limited staff access and checks on the service providers we use.",
        "No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If we become aware of a personal data breach that affects you, we will inform you and the authorities as required by law.",
      ],
    },
    {
      heading: "11. Children",
      body: [
        "This website is intended for adults who run a business, practice or institution, or who are exploring our services for one. We do not knowingly collect personal information from children under 18. If you believe a child has sent us information, please contact us and we will delete it.",
      ],
    },
    {
      heading: "12. Your rights",
      body: [
        "Under the Digital Personal Data Protection Act, 2023 (the “DPDP Act”), you have the right to:",
        "• ask for a summary of the personal data we hold about you and the processing done on it;",
        "• ask us to correct or update inaccurate or incomplete data;",
        "• ask us to erase data that is no longer needed for the purpose it was collected for, subject to legal retention duties;",
        "• withdraw your consent, as described in section 6;",
        "• seek redress through our Grievance Officer, and, if needed, complain to the Data Protection Board of India;",
        "• nominate another person to exercise your rights if you become unable to do so.",
        "To use any of these rights, write to hello@rasimlabs.com from the email address you used to contact us, so we can confirm your identity. We will respond within the time required by the DPDP Act and its rules. TODO: Confirm the timeline before launch.",
      ],
    },
    {
      heading: "13. Grievance Officer",
      body: [
        "If you have a concern or complaint about how we handle your personal data, please contact our Grievance Officer. TODO: Add the Grievance Officer’s name, email address and postal address, as required by the DPDP Act.",
      ],
    },
    {
      heading: "14. Links to other websites",
      body: [
        "This website may link to other websites, including our product websites. Those websites have their own privacy policies, and we are not responsible for how they handle your information.",
      ],
    },
    {
      heading: "15. Changes to this policy",
      body: [
        "We may update this policy from time to time. When we do, we will change the “Last updated” date at the top of this page. For significant changes, we will also tell you on this website before the change takes effect.",
      ],
    },
  ] satisfies LegalSection[],
};

export const TERMS_OF_USE = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Rasim Labs website.",
  sections: [
    {
      heading: "1. Acceptance of these terms",
      body: [
        "By accessing or using this website, you agree to these Terms of Use and to our Privacy Policy. If you do not agree, please stop using the website.",
        "You must be at least 18 years old, or be using this website under the supervision of a parent or guardian, to send us an enquiry.",
      ],
    },
    {
      heading: "2. About this website",
      body: [
        "This website gives general information about Rasim Labs, our mission and the industries we serve. Some products listed here are still being built and are marked as launching soon. Listing a product does not mean it is available to buy or use.",
        "Our software products, such as Swwasth OS, are provided under their own terms of use and privacy policy, which apply in addition to these terms when you use them.",
      ],
    },
    {
      heading: "3. Enquiries, quotes and agreements",
      body: [
        "Sending an enquiry through the contact form is not an order and does not create a contract with us.",
        "Any project, product, price, timeline or service is agreed only in a separate written agreement signed by both parties. Information on this website about prices or timelines, if any, is indicative only.",
      ],
    },
    {
      heading: "4. Acceptable use",
      body: [
        "You agree not to:",
        "• use the website for any unlawful purpose or in a way that breaks these terms;",
        "• send false, misleading or abusive information through our contact form;",
        "• impersonate any person or organisation, or claim an association with us that you do not have;",
        "• attempt to gain unauthorised access to the website, its servers or any account;",
        "• introduce malware, or interfere with or disrupt the website’s operation;",
        "• scrape, copy or harvest content or data from the website using automated means, except for search engines and as allowed by our robots.txt file.",
      ],
    },
    {
      heading: "5. Information on this website",
      body: [
        "We try to keep the information on this website accurate and up to date, but we do not guarantee that it is complete, accurate or current.",
        "Content on this website is for general information only. It is not medical, legal, financial or other professional advice. Always seek advice from a qualified professional for decisions about your health, legal rights, finances or business.",
      ],
    },
    {
      heading: "6. Intellectual property",
      body: [
        "The text, design, logos, graphics and code on this website belong to Rasim Labs or our licensors and are protected by law. You may view and share links to our pages for personal or business evaluation. You may not copy, modify, republish or commercially use our content without our prior written permission.",
        "Names of third-party tools, such as Claude, ChatGPT and Gemini, belong to their respective owners. Their mention on this website does not imply any partnership or endorsement.",
      ],
    },
    {
      heading: "7. Links and third-party services",
      body: [
        "This website links to other websites and third-party services for your convenience. We do not control them and are not responsible for their content, availability or privacy practices. Your use of them is at your own risk.",
      ],
    },
    {
      heading: "8. Disclaimer of warranties",
      body: [
        "To the fullest extent permitted by law, this website is provided “as is” and “as available”, without warranties of any kind, whether express or implied. We do not warrant that the website will be uninterrupted, error-free or free of harmful components.",
      ],
    },
    {
      heading: "9. Limitation of liability",
      body: [
        "To the fullest extent permitted by law, Rasim Labs and its team will not be liable for any indirect, incidental, special or consequential loss or damage arising from your use of, or inability to use, this website or the information on it.",
        "Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law.",
      ],
    },
    {
      heading: "10. Indemnity",
      body: [
        "You agree to indemnify and hold harmless Rasim Labs from any claim or demand arising from your misuse of this website or your breach of these terms, to the extent permitted by law.",
      ],
    },
    {
      heading: "11. Suspension and termination",
      body: [
        "We may restrict, suspend or stop your access to this website at any time, without notice, if we believe you have breached these terms or if we need to protect the website or other users.",
      ],
    },
    {
      heading: "12. Changes to these terms",
      body: [
        "We may update these terms from time to time. The “Last updated” date at the top of this page shows the latest version. Continued use of the website after a change means you accept the updated terms.",
      ],
    },
    {
      heading: "13. Governing law and jurisdiction",
      body: [
        "These terms are governed by the laws of India. Subject to applicable law, the courts at TODO: city, India, will have exclusive jurisdiction over any dispute arising from these terms or your use of this website.",
      ],
    },
    {
      heading: "14. Contact us",
      body: [
        "For any question about these terms, write to hello@rasimlabs.com. TODO: Add the registered address of Rasim Labs.",
      ],
    },
  ] satisfies LegalSection[],
};
