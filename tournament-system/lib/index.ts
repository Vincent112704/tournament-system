import { createSupabaseServerClient } from "@/lib/supabase/server";
import { pool } from "@/lib/db/client";
import { type AllowedMethodsType } from "@/schema/types";
import { z } from "zod";

export async function CreateDatabaseQuery(table: string, METHOD: AllowedMethodsType, body = {} as Record<string, any>) {
    if (process.env.NODE_ENV === "production") {
        await RunSupabaseQuery(table, body, METHOD)
        
    } else {
        const query = queryBuilder(table, METHOD, body) ?? { text: "", values: [] };
        const reponse = await pool.query(query.text, query.values);
    }
}



//PROD

async function RunSupabaseQuery(table: string, body: Record<string, any>, METHOD: AllowedMethodsType) {
    const supabase = createSupabaseServerClient();
    let result

    switch (METHOD) {
        case "POST": {
            result = await supabase.from(table).insert(body).select();
            break
        }
        case "GET": {
            if (Object.keys(body).length > 0) {
                result = await supabase.from(table).select().eq(Object.keys(body)[0], Object.values(body)[0]);
            } else {
                result = await supabase.from(table).select();
            }
            break
        }
    }

    if (result?.error) {
        throw new Error(`Supabase query failed: ${result.error.message}`);
    }

    return result?.data

}



//DEV

function queryBuilder(table: string, METHOD: AllowedMethodsType, body: Record<string, any>) {
    const column_names = Object.keys(body).join(", ");
    const values = Object.values(body);

    switch (METHOD) {
        case "POST": 
            return { text: `INSERT INTO ${table} (${column_names}) VALUES (${values.map((_, index) => `$${index + 1}`).join(", ")})`,
                values: values
            };
        case "GET": {

            if (Object.keys(body).length > 0) {
                return { text: `SELECT * FROM ${table} WHERE ${Object.keys(body)[0]} = $1`, values: [Object.values(body)[0]] };
            } else { //we might have to add pagination here later on, put in tech debt for now
                return { text: `SELECT * FROM ${table}`, values: [] };
            }
        }
    }
}