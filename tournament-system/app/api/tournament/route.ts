import { NextRequest } from "next/server";
import { CreateTournamentController } from "@/modules/tournament/controller/index";

export async function POST(req: NextRequest) {
  return await CreateTournamentController(req);
}

