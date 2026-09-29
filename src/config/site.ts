/**
 * Central place for personal details and integration settings.
 * Edit this file to add LinkedIn / GitHub links or connect the contact form.
 */
export type FormProvider = 'none' | 'formspree' | 'emailjs' | 'resend'

export const site = {
  name: 'Talachutla Hasini',
  role: 'Computer Science Engineering Student',
  email: 'hasinitalachutla@gmail.com',
  phone: '+91 8143094231',
  phoneHref: 'tel:+918143094231',
  addressFull: 'Janda Street, Bobbili, Vizianagaram District, Andhra Pradesh',
  location: 'Bobbili, Vizianagaram District, Andhra Pradesh',
  locationShort: 'Bobbili, Andhra Pradesh',

  /** Served from /public/Hasini-Resume.pdf */
  resumePath: '/Hasini-Resume.pdf',
  resumeFileName: 'Hasini-Resume.pdf',

  /** Leave empty until real URLs exist — buttons stay hidden while empty. */
  social: {
    linkedin: '',
    github: '',
  },

  /**
   * CONTACT FORM CONFIGURATION POINT
   * ---------------------------------
   * provider: 'none'      -> form validates but does NOT send (shows an honest notice + mailto fallback)
   *           'formspree' -> fill formspree.endpoint  (https://formspree.io/f/xxxxxxx)
   *           'emailjs'   -> fill emailjs.serviceId / templateId / publicKey
   *           'resend'    -> Resend needs a secret API key, so call it from your own
   *                          serverless function and put that function's URL in resend.endpoint
   */
  form: {
    provider: 'none' as FormProvider,
    formspree: { endpoint: '' },
    emailjs: { serviceId: '', templateId: '', publicKey: '' },
    resend: { endpoint: '' },
  },
}
