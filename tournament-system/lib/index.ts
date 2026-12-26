import { createSupabaseServerClient } from "@/lib/supabase/server";
import { pool } from "@/lib/db/client";


export async function CreateDatabaseQuery(query : string) {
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