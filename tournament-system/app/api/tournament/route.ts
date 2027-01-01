import { NextRequest, NextResponse} from "next/server";
import { CreateTournamentController } from "@/modules/tournament/controller/index";

export async function POST(req: NextRequest) {
    
    return await CreateTournamentController(req)
}

//works but 

/**
 * {
    "error": {
        "errors": [],
        "properties": {
            "date": {
                "errors": [
                    "Invalid input: expected date, received string"
                ]
            }
        }
    }
}
 */