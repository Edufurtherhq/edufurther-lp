import { LegalTable } from '@/components/molecules/LegalTable/LegalTable';
import { LegalPage } from '@/components/templates/LegalPage/LegalPage';
import { LEGAL_PAGES } from '@/content/pages';
import { metadataFor } from '@/lib/seo/pageMetadata';

export const metadata = metadataFor(LEGAL_PAGES.privacy);

/** The owner's text, word for word. Change it only when they do, and its date with it. */
export default function PrivacyPage() {
  return (
    <LegalPage page="privacy" effective="2 October 2026">
      <h2>1. Who we are</h2>
      <p>
        Edufurther connects African students applying to graduate school with mentors who have made
        the same journey. In this policy, “Edufurther”, “we” and “us” mean{' '}
        <strong>
          EDUFURTHER LTD, registered in Nigeria with the Corporate Affairs Commission (RC 9879131)
        </strong>
        . We are the data controller for the personal data described here.
      </p>
      <p>
        Questions about your privacy:{' '}
        <a href="mailto:privacy@edufurther.org">
          <strong>privacy@edufurther.org</strong>
        </a>
        .
      </p>
      <h2>2. What this policy covers</h2>
      <p>This policy applies to:</p>
      <ul>
        <li>our website at edufurther.org</li>
        <li>our mentorship platform at app.edufurther.org</li>
        <li>our free tools, such as the Scholarship Finder, and any we add later</li>
        <li>emails and messages we exchange with you</li>
      </ul>
      <p>
        It does not cover third-party sites we link to, such as scholarship or university pages.
        Their own policies apply there.
      </p>
      <h2>3. The data we collect</h2>
      <LegalTable
        caption="The data we collect"
        head={['Who', 'What we collect', 'Where it comes from']}
        rows={[
          [
            'Mentees',
            'Name, email, password if you set one (stored securely, never in plain text; you can sign in with an emailed code or magic link instead), country, education background, target countries, field and level of study, goals, profile photo if you add one',
            'You, when you sign up and fill in your profile',
          ],
          [
            'Mentors',
            'Name, email, password if you set one (stored securely, never in plain text; you can sign in with an emailed code or magic link instead), current and past institutions, field, expertise, availability, profile photo, bio, and the identity and credential details we ask for to verify you',
            'You, and the documents or links you provide for verification',
          ],
          [
            'Both',
            'Session bookings, attendance, ratings and reviews, messages sent through the platform, and support requests',
            'Your use of the platform',
          ],
          [
            'Free tool users',
            'What you enter into the tool (for example destination country, level of study, nationality, and optional GPA or English scores)',
            'You. No account is needed and we do not ask for your name or email',
          ],
          [
            'Everyone',
            'Device and usage data: IP address, browser type, pages visited, referring page, approximate location from your IP, and which buttons you click',
            'Automatically, through our cookieless analytics (section 4)',
          ],
        ]}
      />
      <p>
        <strong>Sensitive information.</strong> We do not ask for sensitive data such as health,
        disability, religion or ethnicity.
      </p>
      <h2>4. Cookies and analytics</h2>
      <p>We use only essential cookies:</p>
      <ul>
        <li>
          <strong>Essential cookies</strong> keep you signed in to the platform and keep it secure.
          These are always on.
        </li>
      </ul>
      <p>
        <strong>Analytics.</strong> We use PostHog and our own in-house analytics to see which pages
        and tools are useful. Both are set up to run without cookies.
      </p>
      <p>We do not use advertising cookies and we do not sell your data.</p>
      <h2>5. How we use your data, and our legal basis</h2>
      <LegalTable
        caption="Why we use your data"
        head={['Purpose', 'Legal basis']}
        rows={[
          [
            'Create and run your account, match mentees with mentors, book and run sessions',
            'Performing our contract with you',
          ],
          [
            'Verify mentors’ identity and credentials, investigate reports, keep the community safe',
            'Our legitimate interest in a safe platform',
          ],
          [
            'Produce your free tool result (for example, scholarship matches)',
            'Our legitimate interest in providing a tool you asked for',
          ],
          [
            'Send service emails (booking confirmations, reminders, security notices)',
            'Performing our contract with you',
          ],
          [
            'Send news, tips and scholarship reminders you opted into',
            'Your consent, which you can withdraw at any time',
          ],
          [
            'Understand how the site and tools are used and improve them',
            'Our legitimate interest in basic, cookieless usage statistics',
          ],
          [
            'Meet legal requirements and handle disputes',
            'Our legal obligations and legitimate interests',
          ],
        ]}
      />
      <p>
        We do not make decisions about you based solely on automated processing that have legal or
        similarly significant effects. Our free tools use AI to produce estimates and match
        explanations. These are guides to help you, not decisions about you.
      </p>
      <p>
        <strong>AI processing.</strong> When you use a free tool, the answers you enter are sent to
        our AI providers only to produce your result.
      </p>
      <h2>6. Who we share data with</h2>
      <p>We share personal data only where we need to:</p>
      <ul>
        <li>
          <strong>Between mentees and mentors.</strong> When you book or accept a session, the other
          person sees your profile, the booking details and your messages.
        </li>
        <li>
          <strong>Service providers</strong> who host and run Edufurther for us, under contracts
          that require them to protect your data and use it only on our instructions.
        </li>
      </ul>
      <p>
        These are providers of website and app hosting, databases, AI processing, web search,
        analytics, email and payments, used across the Edufurther platform ecosystem. They act only
        on our instructions and may not use your data for their own purposes. Contact us for a
        current list.
      </p>
      <ul>
        <li>
          <strong>Legal reasons.</strong> If the law requires it, to protect someone’s safety, or to
          enforce our Terms.
        </li>
        <li>
          <strong>Business changes.</strong> If Edufurther is merged, acquired or reorganised, your
          data may transfer to the new owner under this policy.
        </li>
      </ul>
      <p>
        <strong>Video sessions.</strong> Mentoring sessions take place on third-party video tools:
        Google Meet, or Daily, which is built into the Edufurther platform. We may add others, such
        as Zoom or Microsoft Teams. When a session runs on Daily, we log session details such as
        start time, duration and who attended, so we can track sessions. Each provider’s own privacy
        policy also applies to the call. We do not record sessions by default. A session is recorded
        only if everyone in it agrees.
      </p>
      <p>
        <strong>Safety reviews.</strong> Messages between mentees and mentors are private. If a
        conversation or session is reported, our team may review the relevant messages and session
        details to investigate and keep the community safe.
      </p>
      <p>We never sell your personal data.</p>
      <h2>7. How long we keep data</h2>
      <LegalTable
        caption="How long we keep data"
        head={['Data', 'How long']}
        rows={[
          [
            'Account and profile',
            <>
              While your account is open, then deleted within <strong>30</strong> days of you
              closing it
            </>,
          ],
          [
            'Sessions, ratings and messages',
            <>
              While your account is open, plus up to <strong>12</strong> months to handle disputes
              or safety reports
            </>,
          ],
          [
            'Mentor verification records',
            'While you remain a mentor, then deleted within 30 days after your account is closed',
          ],
          [
            'Payment records',
            'Not kept by us. Our payment provider holds them under its own retention rules',
          ],
          [
            'Free tool answers',
            <>
              Not stored as a profile. Cached results are kept for up to <strong>30</strong> days to
              make repeat answers faster, then deleted
            </>,
          ],
          [
            'AI monitoring logs',
            <>
              Up to <strong>30</strong> days
            </>,
          ],
          [
            'Analytics',
            <>
              Up to <strong>24</strong> months, then aggregated or deleted
            </>,
          ],
          ['Marketing email list', 'Until you unsubscribe'],
        ]}
      />
      <h2>8. How we protect your data</h2>
      <p>
        We use encryption in transit (HTTPS), access controls so only people who need data can see
        it, and providers with recognised security practices. No system is perfectly secure. If a
        breach puts your rights at risk, we will tell you and the relevant regulator as the law
        requires.
      </p>
      <h2>9. Your rights</h2>
      <p>Depending on where you live, you can ask us to:</p>
      <ul>
        <li>give you a copy of your data</li>
        <li>correct data that is wrong</li>
        <li>delete your data</li>
        <li>restrict or object to how we use it, including for direct marketing</li>
        <li>send your data to you or another service in a portable format</li>
        <li>withdraw consent you gave, at any time, without affecting what we did before</li>
      </ul>
      <p>
        Email{' '}
        <a href="mailto:privacy@edufurther.org">
          <strong>privacy@edufurther.org</strong>
        </a>{' '}
        to use any of these rights. We will reply within one month, and we may ask you to confirm
        your identity first. You can also delete your account from your settings.
      </p>
      <p>If you are unhappy with how we handled your data, you can complain to your regulator:</p>
      <ul>
        <li>
          <strong>Nigeria:</strong> the Nigeria Data Protection Commission (NDPC)
        </li>
        <li>
          <strong>United Kingdom:</strong> the Information Commissioner’s Office (ICO)
        </li>
        <li>
          <strong>European Union:</strong> the data protection authority in your country
        </li>
        <li>
          <strong>United States:</strong> the Federal Trade Commission (FTC), or your state attorney
          general
        </li>
        <li>
          <strong>Anywhere else:</strong> the data protection authority in your country, where one
          exists
        </li>
      </ul>
      <p>We would appreciate the chance to fix it first, so please contact us.</p>
      <h2>10. Age limit</h2>
      <p>
        Edufurther is for people aged <strong>16</strong> and over. If you are 16 or 17, please get
        a parent or guardian’s agreement before you sign up. We do not knowingly collect data from
        anyone younger than 16. If you think a child has given us data, contact us and we will
        delete it.
      </p>
      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy. When we do, we will change the effective date at the top and post
        the latest version here. For significant changes, we will also let you know on the platform
        or by email where we reasonably can.
      </p>
      <h2>12. Contact</h2>
      <p>
        <strong>EDUFURTHER LTD</strong>
      </p>
      <p>
        Email:{' '}
        <a href="mailto:privacy@edufurther.org">
          <strong>privacy@edufurther.org</strong>
        </a>
      </p>
    </LegalPage>
  );
}
