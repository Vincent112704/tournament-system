import { z } from "zod";

export const CreateMatchSchema = z.object({
  bracket_id: z.uuid(),
  round_number: z.number().int().positive(),
  participant_red: z.string(),
  participant_blue: z.string(),
  status: z.string().default("pending"),
});

export const ReadMatchSchema = CreateMatchSchema.extend({
  match_id: z.uuid(),
});

export const UpdateMatchSchema = CreateMatchSchema.partial();

export const DeleteMatchSchema = z.object({
  match_id: z.uuid(),
});


//TO EDIT