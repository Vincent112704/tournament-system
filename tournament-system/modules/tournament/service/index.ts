import { type CreateTournamentSchemaType } from "@/schema/tournament/tournament.schema";
import { ValidationError } from "@/lib/errors/validation-error";
import { CreateTournamentRepository } from "@/modules/tournament/repository/index";

  export async function CreateTournamentService(body: CreateTournamentSchemaType) {

    const { tournament_name, date, venue, time, organizer } = body
    const timeZone = "Asia/Manila";
    const now = new Date();

    const tournamentDate = date.toLocaleDateString("en-US", { timeZone });
    const todayDate = now.toLocaleDateString("en-US", { timeZone });
    const currentTime = now.toLocaleTimeString("en-GB", { timeZone }).slice(0, 5); 


    if (tournamentDate < todayDate) {
      throw new ValidationError("Tournament date cannot be in the past", 400, "TOURNAMENT_DATE_INVALID")
    }

    if (tournamentDate === todayDate && time <= currentTime) {
      throw new ValidationError("Tournament time cannot be in the past", 400, "TOURNAMENT_TIME_INVALID")
    }

    try {
      await CreateTournamentRepository(body)
    } catch (error) { 
      throw error
    }

    /**
     * TODO:
     *  - Check for duplicate tournament name in db
     *  - Create a new tournament in the db
     
     *  
     */

    


  }