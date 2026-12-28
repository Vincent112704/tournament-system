import { createSupabaseServerClient } from "@/lib/supabase/server";
import { pool } from "@/lib/db/client";
import { type AllowedMethodsType } from "@/schema/types";


export async function CreateDatabaseQuery(query : { text: string, values: unknown[] }, METHOD: AllowedMethodsType) {
    if (process.env.NODE_ENV === "production") {
        const supabase = createSupabaseServerClient();
        const { data, error } = await supabase.rpc("execute_query", {
            query: query,
        });
        
    
        
        return { data, error };
    } else {

        const { rows } = await pool.query(query);
        return { rows };
    }
}