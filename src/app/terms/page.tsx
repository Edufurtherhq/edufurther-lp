import Link from 'next/link';
import { LegalPage } from '@/components/templates/LegalPage/LegalPage';
import { LEGAL_PAGES } from '@/content/pages';
import { PRIVACY } from '@/lib/links';
import { metadataFor } from '@/lib/seo/pageMetadata';

export const metadata = metadataFor(LEGAL_PAGES.terms);

/** The owner's text, word for word. Change it only when they do, and its date with it. */
export default function TermsPage() {
  return (
    <LegalPage page="terms" effective="2 October 2026">
      <h2>1. Agreeing to these terms</h2>
      <p>
        These terms are an agreement between you and{' '}
        <strong>
          EDUFURTHER LTD, registered in Nigeria with the Corporate Affairs Commission (RC 9879131)
        </strong>{' '}
        (“Edufurther”, “we”, “us”). They apply when you use edufurther.org, app.edufurther.org or
        our free tools. By using any of them, you agree to these terms and to our{' '}
        <Link href={PRIVACY}>Privacy Policy</Link>. If you do not agree, please do not use
        Edufurther.
      </p>
      <h2>2. Who can use Edufurther</h2>
      <p>
        You must be at least <strong>16</strong>. If you are under 18, you need a parent or
        guardian’s permission to use Edufurther, and they agree to these terms on your behalf.
        Mentors must be 18 or over. Mentors must also give accurate information about their
        education and experience and pass our verification checks.
      </p>
      <h2>3. Your account</h2>
      <ul>
        <li>Give accurate information and keep it up to date.</li>
        <li>
          Keep your password, and any sign-in codes or links we email you, safe. You are responsible
          for what happens on your account.
        </li>
        <li>
          Tell us straight away at{' '}
          <a href="mailto:terms@edufurther.org">
            <strong>terms@edufurther.org</strong>
          </a>{' '}
          if you think someone else is using it.
        </li>
        <li>One person, one account. Accounts cannot be shared or transferred.</li>
      </ul>
      <h2>4. What Edufurther is, and is not</h2>
      <p>
        Edufurther is a platform that helps mentees and mentors find each other and arrange
        sessions. Mentors share their own experience and opinions.
      </p>
      <p>
        <strong>Edufurther is not an education agency.</strong> We do not recruit students for
        universities, represent any institution, or submit applications on your behalf. Mentors
        guide you, and every decision and application stays yours.
      </p>
      <ul>
        <li>
          <strong>No guarantees of admission, scholarships or visas.</strong> Decisions are made by
          universities, funders and governments, not by us or our mentors.
        </li>
        <li>
          <strong>Mentors are not our employees.</strong> They are independent. Some volunteer their
          time, and some may offer paid sessions in future, but none are employees or agents of
          Edufurther. We verify identity and a credential, but we do not guarantee the accuracy of
          any mentor’s advice.
        </li>
        <li>
          <strong>Not professional advice.</strong> Nothing on Edufurther is legal, immigration,
          financial or tax advice. Check important decisions with the official source or a qualified
          professional.
        </li>
      </ul>
      <h2>5. Free tools</h2>
      <p>
        Edufurther offers free tools, such as the Scholarship Finder, that need no account. These
        terms apply to all of them, including any we add later.
      </p>
      <ul>
        <li>
          <strong>Results are a guide, not a guarantee.</strong> Our tools combine public data and
          AI-generated content. Costs, deadlines and eligibility can change at any time, so always
          confirm details with the official source, such as the funder’s or university’s own page,
          before you act on them.
        </li>
        <li>
          AI can make mistakes. If something looks wrong, report it to{' '}
          <a href="mailto:terms@edufurther.org">terms@edufurther.org</a> or through the reporting
          tool on the platform so we can fix it.
        </li>
        <li>
          You may not scrape, resell or bulk-download the tools’ output, or use automated means to
          overload them.
        </li>
      </ul>
      <h2>6. Community rules</h2>
      <p>Everyone on Edufurther agrees not to:</p>
      <ul>
        <li>harass, threaten, discriminate against or exploit anyone</li>
        <li>share false information about yourself, your credentials or your results</li>
        <li>ask for or offer money, gifts or personal favours outside the platform</li>
        <li>ask for passwords, bank details or identity documents from another user</li>
        <li>promise admission, scholarships or visas in exchange for payment</li>
        <li>post content you do not have the right to share, or that is unlawful or sexual</li>
        <li>copy, scrape, reverse-engineer or disrupt the platform</li>
        <li>
          record a session, or share a recording of one, without the consent of everyone in it
        </li>
      </ul>
      <p>
        If someone breaks these rules, report them through the platform or at{' '}
        <a href="mailto:safety@edufurther.org">
          <strong>safety@edufurther.org</strong>
        </a>
        . We review every report and may warn, suspend or remove accounts.
      </p>
      <p>
        <strong>Off-platform arrangements.</strong> All sessions, messages and payments must stay on
        Edufurther. Anything arranged outside the platform is unofficial and not covered by these
        terms, and Edufurther is not responsible or liable for it.
      </p>
      <h2>7. Extra terms for mentors</h2>
      <ul>
        <li>
          Keep the sessions you accept, or cancel with at least <strong>12</strong> hours’ notice.
        </li>
        <li>Share your honest experience. Do not present opinions as guarantees.</li>
        <li>
          Respect mentees’ privacy. Do not share their information or materials outside the session
          without permission.
        </li>
        <li>
          Do not write applications, essays or personal statements on a mentee’s behalf. Feedback
          and guidance are welcome.
        </li>
        <li>We may display your name, photo, institution and ratings on your public profile.</li>
      </ul>
      <h2>8. Content and intellectual property</h2>
      <p>
        Edufurther’s name, logo, website, tools and their design belong to us. You may not use them
        without our written permission.
      </p>
      <p>
        You keep ownership of what you post, such as your profile, messages and reviews. You give us
        a non-exclusive, worldwide, royalty-free licence to host and display it so we can run
        Edufurther. With your permission, we may feature your review or story in our marketing.
      </p>
      <p>
        If you send us ideas, suggestions or feedback, we may use them to improve Edufurther without
        owing you anything for them.
      </p>
      <h2>9. Ending your use</h2>
      <p>
        You can close your account at any time from your settings. We may suspend or close an
        account that breaks these terms, puts others at risk, or has been inactive for{' '}
        <strong>12</strong> months. Sections 4, 8, 10 and 11 continue to apply after your account
        ends.
      </p>
      <h2>10. Liability</h2>
      <p>
        We provide Edufurther “as is”. We work hard to keep it accurate and available but cannot
        promise it will always be error-free or uninterrupted.
      </p>
      <p>To the extent the law allows, we are not liable for:</p>
      <ul>
        <li>decisions you make based on a mentor’s advice or a tool’s estimate</li>
        <li>admission, scholarship or visa outcomes</li>
        <li>loss of profit, opportunity or data</li>
        <li>the conduct of other users, on or off the platform</li>
      </ul>
      <p>
        Our total liability to you is limited to the greater of the amount you paid us in the 12
        months before the claim, or <strong>US$10</strong>. Nothing in these terms limits liability
        that cannot be limited by law, such as for death or personal injury caused by negligence, or
        for fraud. If you are a consumer, you keep your statutory rights.
      </p>
      <h2>11. Governing law and disputes</h2>
      <p>
        These terms are governed by the laws of <strong>the Federal Republic of Nigeria</strong>.
        Please contact us first so we can try to resolve any problem informally. If we cannot,
        disputes will be handled by the courts of <strong>Nigeria</strong>, unless the law of your
        home country gives you the right to bring a claim there.
      </p>
      <h2>12. Changes to these terms</h2>
      <p>
        We may update these terms. When we do, we will change the effective date at the top and post
        the latest version here. For significant changes, we will also let you know on the platform
        or by email where we reasonably can. If you keep using Edufurther after an update, you
        accept the new terms.
      </p>
      <h2>13. Third-party sites and tools</h2>
      <p>
        Edufurther links to sites and services we do not control, such as scholarship and university
        pages, and video tools used for sessions. We are not responsible for their content,
        availability or practices, and their own terms and policies apply when you use them.
      </p>
      <h2>14. General</h2>
      <ul>
        <li>If any part of these terms is found unenforceable, the rest still applies.</li>
        <li>
          These terms, together with our <Link href={PRIVACY}>Privacy Policy</Link>, are the whole
          agreement between you and us about Edufurther.
        </li>
        <li>If we do not enforce a right straight away, we have not given it up.</li>
        <li>
          We may transfer these terms to another company if Edufurther is reorganised, merged or
          sold. You may not transfer them without our permission.
        </li>
      </ul>
      <h2>15. Contact</h2>
      <p>
        <strong>EDUFURTHER LTD</strong>
      </p>
      <p>
        Email:{' '}
        <a href="mailto:terms@edufurther.org">
          <strong>terms@edufurther.org</strong>
        </a>
      </p>
    </LegalPage>
  );
}
