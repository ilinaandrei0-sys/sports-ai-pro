SPORTS AI PRO – versiune cu funcție server pentru protejarea cheii

IMPORTANT: Nu pune cheia API în index.html, în browser sau în conversație.

DEPLOY:
1) Încarcă acest proiect într-un repository GitHub (toate fișierele și folderul netlify).
2) În Netlify: Add new project / Import an existing project -> GitHub -> selectează repository-ul.
3) În Netlify site: Site configuration -> Environment variables -> Add variable:
   Key: SPORTSTATS_KEY
   Value: cheia ta SportStatsAPI (sk_live_...)
4) Redeploy site-ul după salvarea variabilei.
5) Deschide site-ul -> Setări -> Testează conexiunea.

Dacă site-ul anterior a fost publicat prin drag-and-drop, acesta trebuie redeployat ca proiect conectat la Git pentru a compila Netlify Functions.
Planul gratuit are limitări de volum/freshness și utilizare non-comercială; verifică documentația curentă. API-ul nu furnizează cotele Superbet pe planul gratuit.
Acest prototip nu plasează pariuri și nu oferă predicții AI validate.
