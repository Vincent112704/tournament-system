import { z } from "zod";

export const CreateBracketSchema = z.object({
  tournament_id: z.uuid(),
  weight_division: z.string(),
  format: z.string().default("single-elimination"),
});

export const ReadBracketSchema = CreateBracketSchema.extend({
  bracket_id: z.uuid(),
});

export const UpdateBracketSchema = CreateBracketSchema.partial();

export const DeleteBracketSchema = z.object({
  bracket_id: z.uuid(),
});

//TO EDIT