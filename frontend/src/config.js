// Web inbox of the local MailHog (docker-compose sets VITE_MAILHOG_URL). Left empty in production,
// where emails go to real mailboxes through Brevo — the "open the inbox" links are then hidden.
export const MAILHOG_URL = import.meta.env.VITE_MAILHOG_URL || '';
