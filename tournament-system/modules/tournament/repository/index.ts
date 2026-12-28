import { CreateDatabaseQuery } from "@/lib/index"
import { type CreateTournamentSchemaType } from "@/schema/tournament/tournament.schema";
import { NEXT_BODY_SUFFIX } from "next/dist/lib/constants";

export async function CreateTournamentRepository(body: CreateTournamentSchemaType) {
    const METHOD = "POST"
    const TABLE = "TOURNAMENT"
    
    try { 
        const response = await CreateDatabaseQuery(TABLE, METHOD, body)

        return response
        
    } catch (error) {
        throw error
    }
}
