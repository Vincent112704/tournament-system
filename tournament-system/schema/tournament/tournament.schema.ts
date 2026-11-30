import { z } from "zod";


const DivisionNameSchema = z.string()
const TournamentIdSchema = z.uuid()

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
  division_tournament_id: z.uuid(),
  division_name: DivisionNameSchema,

});

export type DivisionTournamentSchemaType = z.infer<typeof DivisionTournamentSchema>;
export type TournamentSchemaType = z.infer<typeof TournamentSchema>;

//STLL IN REVIEW
//TO DECiDE
// * Should TournamentPlayer be in players.schema.ts or tournament.schema.ts?