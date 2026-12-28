import { z } from "zod";


export const ALLOWED_METHODS = z.enum(["GET", "POST", "PUT", "DELETE", "PATCH"])
export type AllowedMethodsType = z.infer<typeof ALLOWED_METHODS>