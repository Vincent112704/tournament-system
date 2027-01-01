import { NextRequest, NextResponse } from "next/server";
import { CreateTournamentSchema, TournamentSchema } from "@/schema/tournament/tournament.schema";
import { ZodError, z } from "zod";
import { CreateTournamentService } from "@/modules/tournament/service/index";


 export async function CreateTournamentController(req: NextRequest) {
    try {
        const body = await req.json()
        const parsedBody = CreateTournamentSchema.parse(body)

        const result = await CreateTournamentService(parsedBody)
        
        return NextResponse.json({ message: "Tournament created successfully", data: result }, { status: 201 })
    } catch (error){
        if (error instanceof ZodError) {
            console.error("Validation error:", error);
            return NextResponse.json({ error: z.treeifyError(error) }, { status: 400 })
        } 

    }

 }


//  export async function GetTournamentController(req: NextRequest) {
//     try {

//         const body = await req.json()
//         const parsedBody = TournamentSchema.parse(body)


    
//     }


// }
