import { z } from "zod";
import { DivisionTournamentIdSchema } from "@/schema/tournament/tournament.schema";


export const BracketIdSchema = z.uuid()


export const CreateBracketSchema = z.object({
  division_tournament_id: DivisionTournamentIdSchema,
  bracket_name: z.string(),
});

export const ReadBracketSchema = CreateBracketSchema.extend({
  bracket_id: BracketIdSchema,
});

export const UpdateBracketSchema = CreateBracketSchema.partial();

export const DeleteBracketSchema = z.object({
  bracket_id: BracketIdSchema,
});

export type BracketSchemaType = z.infer<typeof ReadBracketSchema>;
export type CreateBracketSchemaType = z.infer<typeof CreateBracketSchema>;
export type UpdateBracketSchemaType = z.infer<typeof UpdateBracketSchema>;
export type DeleteBracketSchemaType = z.infer<typeof DeleteBracketSchema>;