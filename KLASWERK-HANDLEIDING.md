# Klaswerk — handleiding

Met Klaswerk heeft elke docent een eigen account. Per klas zet de docent klaar:

- 📅 **Planning**: een tabel per les of week met deadlines, eventueel met een link naar een planningsdocument.
- 📏 **Rubrics**: criteria × niveaus met punten. Leerlingen zien de rubric vooraf.
- 🎬 **Uitlegvideo's**: YouTube- of Vimeo-links die in de app worden getoond.
- 📥 **Opdrachten met inleverpunt**: leerlingen leveren tekst in, eventueel met een link naar een eigen bestand. De docent beoordeelt met de rubric en geeft een cijfer en feedback. De leerling ziet die daarna in de app.

Elke docent ziet alleen de eigen klassen en het werk dat daarin is ingeleverd.

---

## 1. Eenmalig instellen in Firebase (± 5 minuten)

Open <https://console.firebase.google.com> en kies het project **jeandelafontaine-9c006**.

### a. Inloggen met e-mail aanzetten
1. Kies in het menu links **Build → Authentication** en klik op **Aan de slag**.
2. Klik op het tabblad **Sign-in method** (Inlogmethode) op **E-mail/wachtwoord**.
3. Zet de eerste schakelaar (**E-mail/wachtwoord**) aan en klik op **Opslaan**.
4. Ga naar het tabblad **Settings → Geautoriseerde domeinen** en controleer dat `delafontaine.mooo.com` in de lijst staat. Staat het er niet, voeg het dan toe.
5. Optioneel: zet onder **Templates** de taal op Nederlands. Dan is de mail voor « wachtwoord vergeten » in het Nederlands.

### b. Docentcode
De docentcode (standaard `docent-2027`) staat in de beveiligingsregels, niet in de app. Leerlingen kunnen hem dus niet in de broncode vinden. Wil je een andere code? Verander dan in de regels de tekst in `return 'docent-2027';` en klik op **Publiceren**. Docenten die al goedgekeurd zijn, blijven goedgekeurd.

### c. Beveiligingsregels bijwerken
1. Ga naar **Build → Firestore Database → Regels** (Rules).
2. Vervang de regels door de inhoud van het bestand **`firestore.rules`** uit deze map.
   - Had je bij `leaderboard`, `leerling_voortgang` of `peertips` al eigen, strengere regels? Laat die blokken dan staan en voeg alleen de blokken voor `klassen`, `klasmateriaal` en `inleveringen` toe, samen met de twee hulpfuncties bovenaan.
3. Klik op **Publiceren**.

Er is geen betaald abonnement nodig: alles draait op het gratis Spark-abonnement.

---

## 2. Voor elke docent

1. Klik in de app op **🛠️ Beheer** of op het startscherm op **Ik ben docent**, en vul de **docentcode** in.
2. Kies daarna **Account maken**: vul je naam, je e-mailadres en een wachtwoord van minstens 8 tekens in. Heb je al een account? Kies dan **Inloggen**.
3. Kies onder **Klassen beheren** een klas en een code. Alleen jij ziet deze klas.
4. Stonden er al klassen van vóór de docentaccounts? Die verschijnen onder **📌 Klassen zonder eigenaar**. Klik bij je **eigen** klassen op **Dit is mijn klas**.
5. Ga naar **📋 Klaswerk**, kies je klas en vul de tabbladen in. Vergeet niet op **💾 Opslaan** te klikken.
6. Heb je meerdere klassen met hetzelfde programma? Gebruik het tabblad **📑 Kopiëren**.

**Let op:** op een gedeelde computer moet je na afloop **Uitloggen**.

## 3. Voor leerlingen
- Leerlingen klikken op **📋 Klaswerk** en zien daar de opdrachten, de planning, de beoordeling (rubric) en de video's van hun klas.
- Ze leveren in met tekst en/of een deellink, bijvoorbeeld uit OneDrive of Google Drive met « iedereen met de link mag bekijken ».
- Tot de docent het werk heeft beoordeeld, kunnen ze een nieuwe versie inleveren.
- Werk dat na de deadline wordt ingeleverd, krijgt het label « te laat ».
- Inloggen gaat zoals altijd met naam en pincode. Ook op een ander apparaat zien leerlingen hun eigen inlevering en feedback terug.

## 4. Beoordelen
- Klik in Klaswerk bij een opdracht op **📥 Inleveringen**. Je ziet dan wie wel en wie niet heeft ingeleverd.
- Klik op **✍️ Beoordelen** en kies per criterium een niveau. De app stelt een cijfer voor (1–10 op basis van de punten); dat cijfer kun je aanpassen.
- Schrijf feedback en klik op **Beoordeling opslaan**. De leerling ziet die direct.
- Met **⬇️ Cijfers als CSV** download je de cijferlijst om in Excel of Magister te zetten.

## 5. Goed om te weten
- **Bestanden uploaden** (een PDF of foto direct in de app) zit er bewust niet in. Daarvoor is Firebase Storage nodig, en dat werkt alleen met het Blaze-abonnement met een gekoppelde betaalmethode. Leerlingen leveren bestanden daarom in via een deellink.
- **Privacy:** je slaat werk van minderjarigen op in Firebase (Google). Overleg met je school of dit mag.
- **Wat beveiligd is en wat niet:** de regels zorgen ervoor dat docenten elkaars klaswerk en ingeleverd werk niet kunnen zien of wijzigen. Leerlingvoortgang, de ranglijst en de klassenlijst zijn nog steeds zonder inloggen te bewerken, net als voorheen.

## 6. De intropagina (hele taak eerst)
De intropagina laat leerlingen eerst de **eindopdracht** zien, met waar het eindproduct aan moet voldoen. Daarna volgen een **voorbeeld van een eindproduct**, de **route** (wat elk hoofdstuk oplevert voor de eindopdracht) en een **korte uitleg van de app**.
- **Per klas aanpassen:** ga naar **📋 Klaswerk**, kies je klas en open het tabblad **🏁 Intro**. Je komt er ook via de knop **✏️ Intro voor mijn klas aanpassen** op de intropagina. Je kunt daar onder meer een inleverdatum, een eigen voorbeeldtekst en een link naar een voorbeeldvideo, -PDF of -afbeelding invullen. Velden die je leeg laat, krijgen de standaardtekst.
- **Standaardtekst voor alle klassen:** die staat in **`js/intro-standaard.js`**, met uitleg bovenaan het bestand. Verander alleen de tekst tussen de aanhalingstekens, sla op en push.

## 7. Instellingen per klas (⚙️ Instellingen)

In 📋 Klaswerk → ⚙️ Instellingen kies je per klas:

- **🧭 Begin- en eindvragenlijst (onderzoek)**, standaard **uit**. Aan: leerlingen vullen vóór de leerreis een korte vragenlijst in over lezen en cultuur, en vlak vóór het certificaat dezelfde lijst nog een keer. Daarna zien ze zelf hoe ze gegroeid zijn. Uit: leerlingen krijgen geen vragenlijst.
- **🏆 Ranglijst**: *aan* (namen zichtbaar), *anoniem* (leerlingen zien alleen hun eigen naam, de rest heet « Klasgenoot ») of *uit* (geen ranglijst, alleen de eigen groei in het Dashboard).

Klik op 💾 Opslaan. Leerlingen krijgen de instelling de volgende keer dat ze de app openen.

De resultaten staan in 🛠️ Beheer → 📊 Onderzoek:
- **📊 Leerproces van de klas** en **⬇️ Download leerproces (CSV)**: per tekst (hoe ver gelezen, afgemaakt, gebruikte hulp, boodschap, tijd en eigen mening), per hoofdstuk (cultuurvraag en gesprek) en de eindtekst (aantal woorden, cultuurdetail ja/nee, gekozen rollen).
- **🧭 Begin- en eindmeting** en **⬇️ Download meting (CSV)**: de vragenlijst, alleen voor klassen waarbij die aan stond.
