const env = (import.meta as unknown as { env?: Record<string, string | undefined> })
  .env;

export const publicConfig = {
  contact: {
    supportEmail: env?.VITE_SUPPORT_EMAIL ?? 'support@charity.org',
    supportPhone: env?.VITE_SUPPORT_PHONE ?? '+123 456 7890',
    officeAddress:
      env?.VITE_OFFICE_ADDRESS ?? '123 Charity Street, City, Country',
    officeName: env?.VITE_OFFICE_NAME ?? 'Headquarters',
    officeHours:
      env?.VITE_OFFICE_HOURS ?? 'WhatsApp Available (9AM - 5PM)',
    responseSla: env?.VITE_RESPONSE_SLA ?? 'Typically replies within 24 hours',
  },
  map: {
    embedUrl:
      env?.VITE_MAP_EMBED_URL ??
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153167!3d-37.81720997975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sus!4v1645666822942!5m2!1sen!2sus',
  },
  links: {
    receiptsUrl: env?.VITE_RECEIPTS_URL ?? '/donor-dashboard/history',
    historyFaqUrl: env?.VITE_HISTORY_FAQ_URL ?? '/faq',
    supportHelpUrl: env?.VITE_SUPPORT_HELP_URL ?? '/faq',
    campaignsUrl: env?.VITE_CAMPAIGNS_URL ?? '/campaigns',
  },
  contactMessages: {
    endpointPath: env?.VITE_CONTACT_MESSAGES_PATH ?? '/contact/messages',
  },
  emailJs: {
    serviceId: env?.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: env?.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: env?.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },
};
