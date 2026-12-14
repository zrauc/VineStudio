// Set FORM_ENDPOINT and WHATSAPP_NUMBER when those services are configured.
// For a cross-origin endpoint, add its exact origin to connect-src in /_headers.
const FORM_ENDPOINT = '';
const WHATSAPP_NUMBER = '';

window.VINE_STUDIO_CONFIG = { FORM_ENDPOINT, WHATSAPP_NUMBER };
