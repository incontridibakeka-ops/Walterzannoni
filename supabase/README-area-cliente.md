# Area cliente e form contatti — unico passo rimasto (28 dicembre 2026)

Diagnosi: il progetto Supabase configurato in `src/lib/supabase.ts` non è accessibile dall'account Walter (la dashboard rimanda all'organizzazione) e l'organizzazione Free ha già 2 progetti attivi, quindi non è possibile crearne un terzo gratuito. Per questo registrazione/login e inserimento `quote_requests` falliscono; il form ora apre un fallback email precompilato verso l'indirizzo pubblico del sito.

## Passo di Walter (scegliere una sola opzione)

1. Mettere in pausa/eliminare un progetto Free non usato, oppure passare a Pro.
2. Creare un progetto separato `walterzannoni` (regione EU).
3. In SQL Editor eseguire integralmente `supabase/schema.sql` (tabelle `profiles`, `quote_requests`, trigger profilo, RLS).
4. In Authentication > URL Configuration impostare Site URL `https://walterzannoni.com` e Redirect URLs `https://walterzannoni.com/login` e `https://walterzannoni.com/area-riservata`.
5. In Authentication mantenere attiva la conferma email.
6. Copiare Project URL e chiave anon/publishable (mai service_role) in `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` per la build GitHub Pages, oppure aggiornare i fallback in `src/lib/supabase.ts`.
7. Rilanciare il workflow Deploy to GitHub Pages e testare registrazione, conferma email, login, recupero password, profilo, richieste e logout.

Nessun segreto va committato: la chiave anon/publishable è pubblica e protetta da RLS; la service_role non deve mai stare nel frontend.
