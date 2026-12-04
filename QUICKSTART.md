# RE Portal V2 Quick Start

1. In Supabase, open SQL Editor and run `SUPABASE_V2_UPDATE.sql` once.
2. Replace the files in GitHub with the contents of this folder.
3. Commit the update to your production branch.
4. Let Vercel build the new commit.
5. Log in and test Properties first.

## Test checklist
- Edit a property and set Monthly mortgage payment + Management fee %.
- Edit each occupied unit and confirm the monthly rent amount.
- Rent shows up in the ledger when a payment is posted or imported.
- Mortgage posts automatically for the current month when the portal is opened after the month begins.
- Import the Doorvest CSV from Ledger & Docs > Ledger > Import CSV.
- Test Documents and Utilities.
