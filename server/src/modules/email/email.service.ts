import { env } from '../../config/env.js';
import type { EmailMessage, EmailProvider } from './email.types.js';

class ConsoleEmailProvider implements EmailProvider {
  async send(message: EmailMessage): Promise<void> {
    console.log('--- EMAIL (console provider) ---');
    console.log('To:', message.to);
    console.log('Subject:', message.subject);
    console.log(message.text);
    if (message.html) console.log('HTML:', message.html);
    console.log('--- END EMAIL ---');
  }
}

function getProvider(): EmailProvider {
  // Phase 2 hook: default to console. SMTP/Resend/etc. can be added behind this interface.
  return new ConsoleEmailProvider();
}

export const emailService = {
  async send(message: EmailMessage): Promise<void> {
    if (env.emailProvider === 'none') return;
    const provider = getProvider();
    await provider.send({ ...message, to: message.to || env.emailToNursery });
  },
};
