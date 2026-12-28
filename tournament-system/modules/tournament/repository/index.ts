import { CreateDatabaseQuery } from "@/lib/index"
import { type CreateTournamentSchemaType } from "@/schema/tournament/tournament.schema";

export async function CreateTournamentRepository(body: CreateTournamentSchemaType) {
    const METHOD = "POST"
    const TABLE = "TOURNAMENT"
    const { tournament_name, date, venue, time, organizer } = body
    
    const query = { 
        text: `INSERT INTO ${TABLE} (tournament_name, date, venue, time, organizer) VALUES ($1, $2, $3, $4, $5)`,
        values: [tournament_name, date, venue, time, organizer]
    }

    try { 
        const response = await CreateDatabaseQuery(query, METHOD)
    } catch (error) {
        throw error
    }
}
