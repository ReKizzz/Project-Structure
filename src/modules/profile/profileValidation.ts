import { z } from "zod";
import { text, optional, file, choice } from "../../helpers/validationRules";

export const profileUpdateSchema = z.object({
    current_password: text(),
    fullname: optional(text(255)),
    ownership_type: optional(choice(["INDIVIDUAL", "COMPANY", "ORGANIZATION"])),
    profile_photo: optional(file({ image: true, maxKB: 10240, keepPath: true })),
    company_name: optional(text(255)),
    registration_no: optional(text(255)),
    nrc_no: optional(text(255)),
    passport_no: optional(text(255)),
    phone_number: optional(text(255)),
});
