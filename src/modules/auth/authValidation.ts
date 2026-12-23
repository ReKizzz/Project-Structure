import { z } from "zod";
import { text, email } from "../../helpers/validationRules";

export const loginSchema = z.object({
    email: email(),
    password: text(),
});
