import { z } from "zod";

export const CreatePlayerSchema = z.object({
  full_name: z.string().min(1),
  weight_division: z.string(),
  affiliation: z.string().optional(),
  status: z.string().default("active"),
});

export const ReadPlayerSchema = CreatePlayerSchema.extend({
  player_id: z.uuid(),
});

export const UpdatePlayerSchema = CreatePlayerSchema.partial();

export const DeletePlayerSchema = z.object({
  player_id: z.uuid(),
});

//TO EDIT
