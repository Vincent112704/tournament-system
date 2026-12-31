import { describe, it, expect } from "vitest";
import { CreateTournamentService } from "@/modules/tournament/service/index";
import { CreateTournamentController } from "@/modules/tournament/controller/index"
import { CreateTournamentSchema } from "@/schema/tournament/tournament.schema";
import { NextRequest, NextResponse } from "next/server";


describe("CreateTournamentController", () => {
    it("It Should return a Zod error", async ()=> {

        //Arrange: prepare the necessary inputs
        const input = { 
            "tournament_name": 1,
            "date": new Date(),
            "venue": "Dumaguete City",
            "time": "15:00",
            "organizer": "DUMAA"
        }
        
        const req = new NextRequest(
            "http://localhost/api/tournament",
            {
                method: "POST",
                body: JSON.stringify(input)
            }
        
        )

        //Act: execute the function to test
        const response = await CreateTournamentController(req)


        //Assert: Verify the output.
        expect(response?.status).toBe(400)

        const body = await response?.json();
        expect(body).toHaveProperty('error');
        expect(body.error).toBeDefined();
    })
})


