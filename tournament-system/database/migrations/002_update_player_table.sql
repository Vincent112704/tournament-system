-- +migrate Up
-- ------------------------------------------------------------------------
-- Decompose the single `name` column on the `player` table into three
-- separate columns: FirstName, MiddleName, LastName.
--
-- New columns are defined as `text NOT NULL` with a check that the value
-- is not an empty/whitespace‑only string (using btrim).
-- ------------------------------------------------------------------------

-- Add the three new columns with the required NOT‑NULL and CHECK constraints
ALTER TABLE public.player
    ADD COLUMN "FirstName" text NOT NULL CHECK (btrim("FirstName") <> ''),
    ADD COLUMN "MiddleName" text NOT NULL CHECK (btrim("MiddleName") <> ''),
    ADD COLUMN "LastName" text NOT NULL CHECK (btrim("LastName") <> '');

-- Remove the old combined name column
ALTER TABLE public.player DROP COLUMN name;