import emailjs from "@emailjs/browser";
import { publicConfig } from "@/lib/publicConfig";

const SERVICE_ID = publicConfig.emailJs.serviceId;
const TEMPLATE_ID = publicConfig.emailJs.templateId;
const PUBLIC_KEY = publicConfig.emailJs.publicKey;

type SendEmailResult =
  | { success: true; message: string; result: unknown }
  | { success: false; message: string; error: unknown };

export const sendEmail = async (formElement: HTMLFormElement): Promise<SendEmailResult> => {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    return {
      success: false,
      message: "Email notifications are not configured.",
      error: "EMAILJS_NOT_CONFIGURED",
    };
  }

  try {
    const result = await emailjs.sendForm(
      SERVICE_ID,
      TEMPLATE_ID,
      formElement,
      PUBLIC_KEY,
    );
    return { success: true, message: "Email sent successfully!", result };
  } catch (error) {
    // Keep existing behavior: log + return failure.
    console.error("EmailJS Error:", error);
    return {
      success: false,
      message: "Failed to send email. Please try again later.",
      error,
    };
  }
};
