-- --------------------------------------------------------
-- seed.sql  –  initial seed data for the DUMAA tournament system
-- --------------------------------------------------------
-- Order of inserts respects foreign‑key constraints:
--   weight_division → tournament → division_tournament → player → tournament_player → bracket → match
-- --------------------------------------------------------

-- 1. Weight divisions (the three typical arnis weight classes)
INSERT INTO public.weight_division (division_name, min_weight, max_weight) VALUES
    ('Lightweight',   50.00, 65.00),
    ('Middleweight',  66.00, 80.00),
    ('Heavyweight',  81.00, 100.00);

-- 2. A single tournament (adjust dates/venue/organiser as needed)
INSERT INTO public.tournament (tournament_name, date, venue, time,organizer) VALUES
    ('DUMAA Open 2025', '2025-08-15', 'Dumaguete City Gymnasium', '09:00', 'DUMAA Organizing Committee');

-- 3. Link the tournament to each weight division (one division_tournament row per weight class)
--    We pick the tournament we just inserted (the most recent one).
INSERT INTO public.division_tournament (tournament_id, division_name) VALUES
    ((SELECT tournament_id FROM public.tournament ORDER BY tournament_id DESC LIMIT 1), 'Lightweight'),
    ((SELECT tournament_id FROM public.tournament ORDER BY tournament_id DESC LIMIT 1), 'Middleweight'),
    ((SELECT tournament_id FROM public.tournament ORDER BY tournament_id DESC LIMIT 1), 'Heavyweight');

-- 4. Players (FirstName, MiddleName, LastName, age, coach, team)
INSERT INTO public.player ("FirstName", "MiddleName", "LastName", age, coach, team) VALUES
    ('John', 'Michael', 'Doe', 22, 'Coach A', 'Team Philippines'),
    ('Jane', 'Elizabeth', 'Smith', 24, 'Coach B', 'Team Negros'),
    ('Mike', 'David', 'Brown', 28, 'Coach C', 'Team Dumaguete');

-- 5. Register each player in the appropriate weight division
--    (registered weight must lie within the division’s min‑max range)
INSERT INTO public.tournament_player (player_id, division_tournament, registered_weight_kg) VALUES
    ((SELECT player_id FROM public.player WHERE "FirstName" = 'John' AND "LastName" = 'Doe'),
     (SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Lightweight'),
     60.00),                       -- John’s weight falls in Lightweight

    ((SELECT player_id FROM public.player WHERE "FirstName" = 'Jane' AND "LastName" = 'Smith'),
     (SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Middleweight'),
     70.00),                       -- Jane’s weight falls in Middleweight

    ((SELECT player_id FROM public.player WHERE "FirstName" = 'Mike' AND "LastName" = 'Brown'),
     (SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Heavyweight'),
     85.00);                      -- Mike’s weight falls in Heavyweight

-- 6. Bracket per division (one simple bracket per weight class)
INSERT INTO public.bracket (division_tournament, bracket_name) VALUES
    ((SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Lightweight'), 'Bracket A'),
    ((SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Middleweight'), 'Bracket B'),
    ((SELECT division_tournament FROM public.division_tournament WHERE division_name = 'Heavyweight'), 'Bracket C');

-- 7. Initial matches – slots (player_1 / player_2) are left NULL;
--    the “finalize_match” function will populate them when results are recorded.
INSERT INTO public.match (bracket_id, round_number) VALUES
    ((SELECT bracket_id FROM public.bracket WHERE bracket_name = 'Bracket A'), 1),
    ((SELECT bracket_id FROM public.bracket WHERE bracket_name = 'Bracket B'), 1),
    ((SELECT bracket_id FROM public.bracket WHERE bracket_name = 'Bracket C'), 1);

-- --------------------------------------------------------
-- End of seed.sql
-- --------------------------------------------------------
