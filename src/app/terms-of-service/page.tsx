
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileCheck2, Gavel } from 'lucide-react'; // Gavel is a good icon for legal terms

export default function TermsOfServicePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <FileCheck2 className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Terms of Service</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Please read these Terms of Service carefully before using the SoulSync application.
      </p>

      <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Gavel className="mr-2 h-5 w-5 text-primary" />
            User Agreement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-lg font-semibold text-card-foreground pt-2">1. Acceptance of Terms</h2>
          <p>By accessing or using SoulSync (&quot;the Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you disagree with any part of the terms, then you may not access the Service.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">2. Use of the Service</h2>
          <p>SoulSync provides tools for mental wellness tracking, journaling, AI-driven insights, and community support. You agree to use the Service responsibly and in accordance with all applicable laws.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>You are responsible for maintaining the confidentiality of your account information.</li>
            <li>You must not use the Service for any illegal or unauthorized purpose.</li>
            <li>You must not misuse the AI features or support groups (e.g., by posting harmful content).</li>
          </ul>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">3. Disclaimer of Medical Advice</h2>
          <p>SoulSync is not a substitute for professional medical advice, diagnosis, or treatment. The Service provides information and tools for self-help and peer support but does not constitute medical or psychological counseling. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical or mental health condition.</p>
          <p className="font-semibold text-destructive">If you are experiencing a crisis or believe you or someone else may be in danger, please contact emergency services or a crisis hotline immediately.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">4. Intellectual Property</h2>
          <p>The Service and its original content (excluding user-provided content), features, and functionality are and will remain the exclusive property of SoulSync and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without الصحيفة SoulSync.</p>
          
          <h2 className="text-lg font-semibold text-card-foreground pt-2">5. User Content</h2>
          <p>You retain ownership of any intellectual property rights that you hold in your content (e.g., journal entries). When you upload, submit, store, send or receive content to or through our Service, you give SoulSync a worldwide license to use, host, store, reproduce, modify, create derivative works, communicate, publish, publicly perform, publicly display and distribute such content for the limited purpose of operating, promoting, and improving our Services, and to develop new ones.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">6. Termination</h2>
          <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">7. Limitation of Liability</h2>
          <p>In no event shall SoulSync, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
          
          <h2 className="text-lg font-semibold text-card-foreground pt-2">8. Changes to Terms</h2>
          <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>

          <h2 className="text-lg font-semibold text-card-foreground pt-2">9. Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us via the &quot;Contact Us&quot; page or at legal@soulsync.example.com (replace with a real email if applicable).</p>
        </CardContent>
      </Card>
    </div>
  );
}
