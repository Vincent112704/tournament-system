import { z } from "zod";


export const DivisionNameSchema = z.string()
export const TournamentIdSchema = z.uuid()
export const DivisionTournamentIdSchema = z.uuid()

export const CreateTournamentSchema = z.object({
  tournament_name: z.string(),
  date: z.date(),
  venue: z.string(),
  time: z.string(),
  organizer: z.string(),
});

export const TournamentSchema = CreateTournamentSchema.extend({
  tournament_id: TournamentIdSchema,
});

export const UpdateTournamentSchema = CreateTournamentSchema.partial();

export const DeleteTournamentSchema = z.object({
  tournament_id: TournamentIdSchema,
});


export const WeightDivisionSchema = z.object({
  division_name: DivisionNameSchema,
  min_weight: z.number().int(),
  max_weight: z.number().int(),
});


export const DivisionTournamentSchema = z.object({
  tournament_id: TournamentIdSchema,
  division_tournament_id: DivisionTournamentIdSchema,
  division_name: DivisionNameSchema,

});

export type DivisionTournamentSchemaType = z.infer<typeof DivisionTournamentSchema>;
export type CreateTournamentSchemaType = z.infer<typeof CreateTournamentSchema>;
export type TournamentSchemaType = z.infer<typeof TournamentSchema>;

