# Demo Script — Person C (Data, QA & Release)

1. **Intro (30s)**
   - Explain my role: Oracle schema, PL/SQL, seed data, SQL proof scripts, reset script.

2. **Reset + Seed (1 min)**
   - Run in SQL Developer: `01_tables.sql`, `02_sequences.sql`, `03_procedures.sql`, `04_functions.sql`, `05_triggers.sql`, `seed.sql`.

3. **Staff Hire flow (2 min)**
   - Teammate uses Staff Hire form in UI.
   - I run `sql-proof.sql` part that shows latest staff rows.

4. **Staff Update flow (1–2 min)**
   - Teammate edits salary/phone/email.
   - I rerun latest staff query to show changes.

5. **Branch address + New Branch (3 min)**
   - Show function `get_branch_address` SELECT.
   - Teammate creates new branch in UI.
   - I show newest branch row and address.

6. **Client Register (1–2 min)**
   - Teammate registers a client.
   - I show newest client row.

7. **Data quality test (1 min)**
   - Show `99_test_blocks.sql` negative salary block → explain trigger error.

8. **Wrap-up (30s)**
   - Mention traceability matrix and how every requirement maps to UI + API + DB + proof.
