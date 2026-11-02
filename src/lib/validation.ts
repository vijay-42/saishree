import { z } from "zod";

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

const today = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};
const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** Indian mobile or international number; allows spaces, dashes and a leading +. */
const phonePattern = /^\+?[0-9][0-9\s-]{8,16}[0-9]$/;

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(80, "Please use a shorter name."),
    phone: z
      .string()
      .trim()
      .regex(phonePattern, "Please enter a valid mobile number, e.g. +91 98765 43210."),
    email: z.string().trim().email("Please enter a valid email address."),
    checkIn: z.string().regex(isoDate, "Please choose a check-in date."),
    checkOut: z.string().regex(isoDate, "Please choose a check-out date."),
    adults: z.coerce.number<string>().int().min(1, "At least 1 adult is required.").max(30, "For groups over 30, please call us."),
    children: z.coerce.number<string>().int().min(0).max(20),
    rooms: z.coerce.number<string>().int().min(1, "At least 1 room is required.").max(20, "For more than 20 rooms, please call us."),
    message: z.string().trim().max(1000, "Please keep your message under 1000 characters.").optional(),
    consent: z.literal(true, { error: "Please agree so we can contact you about your enquiry." }),
    /** Honeypot. Real visitors never see or fill this field. */
    company: z.string().max(0).optional(),
  })
  .refine((v) => parse(v.checkIn) >= today(), {
    path: ["checkIn"],
    message: "Check-in date cannot be in the past.",
  })
  .refine((v) => parse(v.checkOut) > parse(v.checkIn), {
    path: ["checkOut"],
    message: "Check-out must be after check-in.",
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;
