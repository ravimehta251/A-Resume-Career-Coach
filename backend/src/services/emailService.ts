import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const hasSmtpConfig = Boolean(env.email.host && env.email.user && env.email.pass);

const transporter = hasSmtpConfig
  ? nodemailer.createTransport({
      host: env.email.host,
      port: env.email.port,
      secure: env.email.port === 465,
      auth: {
        user: env.email.user,
        pass: env.email.pass
      }
    })
  : null;

export const sendEmail = async (to: string, subject: string, html: string): Promise<void> => {
  if (!transporter) {
    console.log('[Email skipped]', { to, subject });
    return;
  }

  await transporter.sendMail({
    from: env.email.user,
    to,
    subject,
    html
  });
};
