import { z } from "zod";
import { BracketIdSchema } from "@/schema/brackets/brackets.schema";
import { TournamentPlayerIdSchema } from "@/schema/players/players.schema";

const MatchSlotSchema = z.union([
  z.literal(1),
  z.literal(2),
]);

type MatchSlot = z.infer<typeof MatchSlotSchema>;

const MatchIdSchema = z.uuid()


export const CreateMatchSchema = z.object({
  match_id: MatchIdSchema,
  bracket_id: BracketIdSchema,
  player_1_id: TournamentPlayerIdSchema,
  player_2_id: TournamentPlayerIdSchema,
  winner_id: TournamentPlayerIdSchema.nullable(),
  next_match_id: MatchIdSchema.nullable(),
  next_match_slot: MatchSlotSchema.nullable()
});

export const ReadMatchSchema = CreateMatchSchema.extend({
  match_id: MatchIdSchema,
});

export const UpdateMatchSchema = CreateMatchSchema.partial();

export const DeleteMatchSchema = z.object({
  match_id: MatchIdSchema,
});


