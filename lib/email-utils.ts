import { Resend } from 'resend';

// Initialize the Resend client
// The NEXT_PUBLIC_ is not used because emails should only be sent server-side
const resend = new Resend(process.env.RESEND_API_KEY);

interface BulkEmailRecipient {
  id: string;      // Subscriber ID (used for SID tracking)
  email: string;   // Recipient email
  name?: string;   // Optional first name
}

interface BulkEmailPayload {
  recipients: BulkEmailRecipient[];
  subject: string;
  fromName?: string;
  fromEmail?: string;
  // Function that generates the HTML string per user, allowing us to dynamically inject their SID
  generateHtml: (recipient: BulkEmailRecipient) => string; 
}

/**
 * Sends emails to multiple users individually.
 * CRITICAL RULE: Never send one payload to a massive array or use BCC (rate limits/spam).
 * Always loop and send 1 at a time. 
 */
export async function sendBulkEmailsBatched({
  recipients,
  subject,
  fromName = 'Your App',
  fromEmail = 'noreply@yourdomain.com',
  generateHtml,
}: BulkEmailPayload) {
  const BATCH_SIZE = 10; // Adjust based on Resend's rate limits (e.g. 10/sec)
  const results = { successful: 0, failed: 0, errors: [] as Error[] };

  for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
    const batch = recipients.slice(i, i + BATCH_SIZE);
    
    // Process the batch concurrently
    const batchPromises = batch.map(async (recipient) => {
      try {
        const htmlContent = generateHtml(recipient);
        
        await resend.emails.send({
          from: `${fromName} <${fromEmail}>`,
          to: recipient.email,
          subject: subject,
          html: htmlContent,
        });
        
        return { success: true, email: recipient.email };
      } catch (error: any) {
        return { success: false, email: recipient.email, error };
      }
    });

    const batchResults = await Promise.allSettled(batchPromises);

    // Tally results
    batchResults.forEach((result) => {
      if (result.status === 'fulfilled' && result.value.success) {
        results.successful++;
      } else {
        results.failed++;
        results.errors.push(
          result.status === 'rejected' ? result.reason.error : result.value.error
        );
      }
    });

    // Optional delay between batches to respect rate limits if sending thousands
    if (i + BATCH_SIZE < recipients.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  return results;
}

/**
 * Utility function to wrap your links with the Subscriber ID.
 * Usage: <a href={appendTracking(recipient, "https://app.com/dashboard")}>Login</a>
 */
export function appendSID(recipient: BulkEmailRecipient, baseUrl: string) {
  const url = new URL(baseUrl);
  url.searchParams.append('SID', recipient.id);
  return url.toString();
}
