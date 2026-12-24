// Legal pages. DRAFT for review: not legal advice. Replace every [placeholder] before launch.

const DraftBanner = () => (
  <p className="draft-banner" role="note">
    Draft for review — not legal advice. Last updated: 24 Dec 2026.
  </p>
);

export const PrivacyPage = ({ goBack }) => (
  <div className="legal-container animate-in">
    <button type="button" className="back-btn link-btn" onClick={goBack}>← Back to App</button>
    <DraftBanner />
    <h1>Privacy Policy</h1>
    <section>
      <h2>1. Who we are</h2>
      <p>FodPick is run by [Business legal name] ("we", "us"), [Postal address], India. Contact: [Contact email].
        This policy is written for India's Digital Personal Data Protection Act, 2023 (DPDP Act), and also
        describes your rights under the EU/UK GDPR and California law (CCPA/CPRA) where those apply.</p>
    </section>
    <section>
      <h2>2. What we collect</h2>
      <p>FodPick has no accounts and no sign-up. The ingredients and cuisine you pick are processed only in your
        browser and are never sent to us. We save two small preferences in your browser's local storage:
        your light/dark theme and your cookie choice. We do not run our own analytics.</p>
    </section>
    <section>
      <h2>3. Cookies and advertising</h2>
      <p>If you click "Accept" on the cookie banner, we load Google AdSense, which uses cookies and similar
        technology to show and measure ads and may use your browsing to personalise ads. If you click "Reject",
        no ad scripts or advertising cookies are loaded. You can change or withdraw your choice at any time from
        "Cookie settings" in the footer. Learn how Google uses data at policies.google.com/technologies/partner-sites.
        The only other storage we use is the strictly necessary local storage described above.</p>
    </section>
    <section>
      <h2>4. Service providers (sub-processors)</h2>
      <p>These third parties receive technical data such as your IP address and browser details when you use the site:</p>
      <ul>
        <li>Google AdSense (Google LLC / Google Ireland) — advertising, only after you accept cookies.</li>
        <li>Google Fonts (Google LLC) — web fonts loaded from Google's servers.</li>
        <li>[Hosting provider, e.g. Netlify, Vercel or GitHub Pages] — serving the website and keeping security logs.</li>
      </ul>
      <p>Some of these providers process data outside India, including in the United States.</p>
    </section>
    <section>
      <h2>5. Retention</h2>
      <p>Preferences stay in your browser until you clear them. Hosting logs and advertising data are kept by the
        providers above under their own retention policies.</p>
    </section>
    <section>
      <h2>6. Your rights</h2>
      <p>Subject to applicable law, you can ask to access, correct or erase personal data about you, withdraw
        consent, nominate someone to exercise your rights, and raise a grievance. Under GDPR you may also object
        or ask for portability; California residents may opt out of the "sale" or "sharing" of personal
        information for targeted ads — clicking "Reject" does this. Because we do not hold an account or profile
        for you, most requests will concern the third parties listed above.</p>
    </section>
    <section>
      <h2>7. Children</h2>
      <p>FodPick is meant for general audiences. Under the DPDP Act, users under 18 should use it with a parent or
        guardian's consent, and we do not knowingly allow personalised advertising for children. If you are under
        18, please do not accept advertising cookies.</p>
    </section>
    <section>
      <h2>8. Grievance officer</h2>
      <p>[Grievance officer name], [Contact email]. We aim to respond within [30] days. If you are not satisfied,
        you may complain to the Data Protection Board of India or your local data protection authority.</p>
    </section>
    <section>
      <h2>9. Changes</h2>
      <p>We will update the date at the top of this page when this policy changes.</p>
    </section>
  </div>
);

export const TermsPage = ({ goBack }) => (
  <div className="legal-container animate-in">
    <button type="button" className="back-btn link-btn" onClick={goBack}>← Back to App</button>
    <DraftBanner />
    <h1>Terms of Service</h1>
    <section>
      <h2>1. Acceptance of terms</h2>
      <p>These terms are between you and [Business legal name]. By using FodPick you agree to them. If you do not
        agree, please do not use the app. If you are under 18, use FodPick with a parent or guardian's permission.</p>
    </section>
    <section>
      <h2>2. The service</h2>
      <p>FodPick suggests recipes from a fixed list based on the ingredients you pick. It is free and supported by ads.
        We may change or stop the service at any time.</p>
    </section>
    <section>
      <h2>3. Food safety and allergies</h2>
      <p>Recipes are general suggestions. They are not checked for allergens, dietary needs or medical conditions.
        Always check ingredients, cook food safely, and use your own judgement.</p>
    </section>
    <section>
      <h2>4. Disclaimer of warranty</h2>
      <p>The service is provided "as is" and "as available", without warranties of any kind, to the extent the law allows.</p>
    </section>
    <section>
      <h2>5. Limitation of liability</h2>
      <p>To the extent the law allows, we are not liable for indirect or consequential losses, or for injury, illness
        or allergic reactions arising from use of the recipes. Nothing in these terms limits rights you have under
        consumer protection law that cannot be excluded.</p>
    </section>
    <section>
      <h2>6. Third-party ads and links</h2>
      <p>Ads are provided by Google and may link to other websites. We are not responsible for their content or practices.</p>
    </section>
    <section>
      <h2>7. Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts at [City], India have jurisdiction, subject to
        any mandatory rights you have where you live.</p>
    </section>
    <section>
      <h2>8. Contact</h2>
      <p>[Contact email]</p>
    </section>
  </div>
);
