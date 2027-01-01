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


export async function GetTournamentRepository() {
    const METHOD = "GET"
    const TABLE = "TOURNAMENT"

    try {
        const response = await CreateDatabaseQuery(TABLE, METHOD)
        return response
    } catch (error) {
        throw error
    }
}

export async function GetTournamentByIdRepository(tournament_id: string) {
    const METHOD = "GET"
    const TABLE = "TOURNAMENT"
    const body = { tournament_id }

    try {
        const response = await CreateDatabaseQuery(TABLE, METHOD, body)
        return response
    } catch (error) {
        throw error
    }

}