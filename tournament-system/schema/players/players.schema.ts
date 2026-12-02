import { z } from "zod";
import { DivisionTournamentIdSchema } from "@/schema/tournament/tournament.schema";

export const PlayerIdSchema = z.uuid()
export const TournamentPlayerIdSchema = z.uuid()

export const CreatePlayerSchema = z.object({
  full_name: z.string().min(1), // TO BE DECOMPOSED
  age: z.number().int().min(1),
  coach_name: z.string().min(1),
  team_name: z.string().min(1),
});

export const ReadPlayerSchema = CreatePlayerSchema.extend({
  player_id: PlayerIdSchema,
});

export const UpdatePlayerSchema = CreatePlayerSchema.partial();

export const DeletePlayerSchema = z.object({
  player_id: PlayerIdSchema,
});

export const TournamentPlayerSchema = z.object({
  tournament_player_id: TournamentPlayerIdSchema,
  player_id: PlayerIdSchema,
  division_tournament_id: DivisionTournamentIdSchema,
  registered_weight_kg: z.number()
});


export type PlayerSchemaType = z.infer<typeof ReadPlayerSchema>;
export type TournamentPlayerSchemaType = z.infer<typeof TournamentPlayerSchema>;
export type CreatePlayerSchemaType = z.infer<typeof CreatePlayerSchema>;
export type UpdatePlayerSchemaType = z.infer<typeof UpdatePlayerSchema>;
export type DeletePlayerSchemaType = z.infer<typeof DeletePlayerSchema>;

//TODO: should I add CRUD for the associative tables??

