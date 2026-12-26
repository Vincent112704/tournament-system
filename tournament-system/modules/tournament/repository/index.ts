import { CreateDatabaseQuery } from "@/lib/index"
import { type CreateTournamentSchemaType } from "@/schema/tournament/tournament.schema";

export async function CreateTournamentRepository(body: CreateTournamentSchemaType) {
    const { tournament_name, date, venue, time, organizer } = body
    /**
     * TODO:
     *  - create a query builder
     *  - DO NOT interpolate the values directly into the query string. Use parameterized queries to prevent SQL injection attacks.
     *  - Pass query to client db where query will be executed. If error occurs, throw an error and propagate back to the service.
     */
}
