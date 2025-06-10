
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <FileText className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Privacy Policy</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Your privacy is important to us. This policy outlines how SoulSync collects, uses, and protects your personal information.
      </p>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <ShieldCheck className="mr-2 h-5 w-5 text-primary" />
            Our Commitment to Your Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-lg font-semibold text-card-foreground pt-2">1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you create an account, fill out a form, submit a journal entry, or communicate with us. This may include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Account Information: Name, email address, password.</li>
            <li>Journal Entries: Text and any contextual data you provide (e.g., mood, sleep notes).</li>
            <li>Wearable Data: If you connect a device, we may collect data like heart rate, sleep patterns, and activity levels, as permitted by you.</li>
            <li>Communication Data: Records of your interactions with our support or AI assistant.</li>
          </ul>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">2. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Provide, maintain, and improve SoulSync services.</li>
            <li>Personalize your experience, such as offering tailored insights or suggestions.</li>
            <li>Communicate with you about your account or our services.</li>
            <li>Analyze usage trends to improve the app.</li>
            <li>Ensure the security and integrity of our platform.</li>
          </ul>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">3. Data Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share information in the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>With your consent or at your direction.</li>
            <li>With third-party service providers who perform services on our behalf (e.g., cloud hosting), under strict confidentiality agreements.</li>
            <li>For legal reasons, such as responding to a subpoena or protecting our rights.</li>
            <li>Anonymized or aggregated data may be used for research or statistical purposes.</li>
          </ul>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">4. Data Security</h2>
          <p>We implement robust security measures, including end-to-end encryption for sensitive data, to protect your information from unauthorized access, alteration, disclosure, or destruction.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">5. Your Rights and Choices</h2>
          <p>You have rights regarding your personal information, including the right to access, correct, or delete your data. You can manage your data through your account settings or by contacting us.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">6. Children&apos;s Privacy</h2>
          <p>SoulSync is not intended for children under the age of 13 (or a higher age threshold depending on your jurisdiction). We do not knowingly collect personal information from children.</p>
          
          <h2 className="text-lg font-semibold text-card-foreground pt-2">7. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the &quot;Last Updated&quot; date.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">8. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us through the &quot;Contact Us&quot; page or at privacy@soulsync.example.com (replace with a real email if applicable).</p>
        </CardContent>
      </Card>
    </div>
  );
}
