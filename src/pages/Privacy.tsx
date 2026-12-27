import LegalPageLayout from "@/components/LegalPageLayout";

const Privacy = () => (
  <LegalPageLayout title="Privacy Policy">
    <p>
      This policy explains how Student Navigator ("we", "us") handles information when you use
      <a href="https://www.studentnavigator.site"> studentnavigator.site</a>. We provide student
      guidance for university processes and use information to operate and improve that service.
    </p>

    <section>
      <h2>Information we collect</h2>
      <p>
        If you choose Google sign-in, we request only basic Google account profile and email
        information (the OpenID Connect profile and email scopes). This includes your name, email
        address, and profile picture, which we use to create and identify your account and personalize
        your profile. We do not request access to Gmail, Drive, contacts, calendars, or other Google
        account content.
      </p>
      <p className="mt-3">
        You can also sign in using email or phone. Depending on the method you choose, Supabase
        processes your email address or phone number and authentication credentials. You may provide
        or update your display name, phone number, and a profile photo.
      </p>
      <p className="mt-3">
        To tailor guidance, we store your university, faculty, department, level, and current
        onboarding stage. We also store your checklist selections, completed guide steps, and any
        due dates you set. If you submit a community update or school request, we store its text and
        related institution details for moderation and display.
      </p>
      <p className="mt-3">
        Your browser stores your Supabase sign-in session, recently selected schools, and the dates
        local reminders were shown. Optional reminders use browser notifications on your device;
        Student Navigator does not send push or email reminders.
      </p>
    </section>

    <section>
      <h2>How we use information</h2>
      <p>
        We use information to authenticate you, maintain your profile, personalize university
        guidance, save your progress and checklist, manage due dates and local reminders, and
        moderate community contributions. Approved community updates are visible to other users;
        pending updates can be reviewed by authorized moderators. Please do not include sensitive
        personal information in an update.
      </p>
      <p className="mt-3">
        Authorized staff may use AI-assisted tools to review a submitted community update or draft
        an institution guide. For update review, the update text and related school details, together
        with relevant published guide content, are sent through the third-party AI gateway
        configured for the service to its model provider for a recommendation. Guide drafting
        sends the institution and guide-template information. AI results are recommendations or
        drafts, not automatic publication decisions.
      </p>
    </section>

    <section>
      <h2>Storage, protection, and sharing</h2>
      <p>
        Student Navigator uses Supabase for authentication, database, and file storage, and Vercel
        for hosting. Account and student data are stored in Supabase; profile photos uploaded in the
        app are kept in a private Supabase Storage bucket. We use access controls, including
        database row-level security, and secure connections to help protect information. No
        internet service can guarantee absolute security.
      </p>
      <p className="mt-3">
        We share information with service providers, including Supabase and Vercel, only as needed
        to provide, host, and maintain the app. AI providers receive only the information described
        above when an authorized staff member uses an AI feature. We do not sell personal
        information and do not use it for advertising. We may disclose information if required by
        law or necessary to protect the service, its users, or their rights.
      </p>
    </section>

    <section>
      <h2>Retention and deletion requests</h2>
      <p>
        We retain account information and associated student data while your account is active and
        as needed to operate the service. You can request deletion of your account and associated
        data by emailing <a href="mailto:johnstephenosu@gmail.com">johnstephenosu@gmail.com</a>.
        Please use the email address associated with your account so we can verify the request.
        Deletion may take time to complete, and limited copies may remain temporarily in backups
        or where retention is required by law.
      </p>
    </section>

    <section>
      <h2>Google API Services User Data Policy</h2>
      <p>
        Student Navigator's use and transfer to any other app of information received from Google
        APIs will adhere to the
        {" "}<a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>, including its Limited Use requirements. Google account data is used only to provide
        the sign-in and profile features described here, and is not sold or used for advertising.
      </p>
    </section>

    <section>
      <h2>Contact and updates</h2>
      <p>
        Questions or privacy requests can be sent to{" "}
        <a href="mailto:johnstephenosu@gmail.com">johnstephenosu@gmail.com</a>. We may update this
        policy as the service changes; the effective date above indicates the latest revision.
      </p>
    </section>
  </LegalPageLayout>
);

export default Privacy;
