# MOVIN Website Redesign

Pre-Live-Website fuer MOVIN Physiotherapie Freiburg und Rust.

Die Website bildet die neue digitale MOVIN Markenwelt ab: Physiotherapie, Training, Standorte, Karriere, MOVIN App, KI-gestuetzte Physiotherapie, digitale Anamnese und Kontakt-/Bewerbungsprozesse.

## Website und App

Die Seite ist als moderne React/Vite-Anwendung aufgebaut und verbindet klassische Website-Inhalte mit digitalen Services von MOVIN:

- Leistungsseiten fuer Therapie, Training, Praevention, Sportphysiotherapie, KGG, MTT, SensoPro, Skillcourt und weitere Angebote.
- Standortseiten fuer Lorettoberg, Mooswald und Europa-Park Rust mit Team, Galerie, Kontakt und lokalen SEO-Daten.
- MOVIN App Bereich mit App-Screens, Feature-Videos und Download-Verweisen.
- Digitale Services wie Anamnesebogen, KI-gestuetzte Physiotherapie und Formularstrecken.
- Karrierebereich mit Stellenangeboten, PDF-Downloads und Bewerbungsupload.
- SEO-Grundlage mit Canonicals, strukturierten Daten, Sitemap-Logik und lokalen Landingpages.

## Aktueller Stand

- Aktuelle Version: `1.1.56`
- Letzter Release-Tag: `v1.1.56`
- Branch: `main`
- Projektstatus: Production

## Changelog

Das vollstaendige Changelog liegt in [CHANGELOG.md](./CHANGELOG.md).

### [1.1.56] - 2026-11-30

- Moritz Kohl und Anna Weisbrod nach Kundenbestaetigung auch in das Standortteam Lorettoberg aufgenommen.

### [1.1.55] - 2026-11-30

- Moritz Kohl und Anna Weisbrod zur Teamseite hinzugefuegt; ihre Standortzuordnung ist noch offen.
- Mareike Strittmatters Foto auf Team- und bisherigen Standortseiten ersetzt.
- Einheitliche, quadratische WebP-Portraets im vorhandenen MOVIN-Hintergrundstil eingebunden.

### [1.1.54] - 2026-10-26

- Funktionskarten der MOVIN App fuer kleine Smartphones und schmale Desktop-Spalten ohne Textueberlappung angepasst.
- Tablet-Kopfzeile mit kompaktem Menue bis zum Desktop-Breakpoint abgesichert.
- Standort-Ueberschriften fuer kleine Smartphones ohne abgeschnittene Woerter angepasst.

### [1.1.53] - 2026-10-26

- Startseite und Mooswald fuer die allgemeine beziehungsweise lokale Suchintention klarer voneinander abgegrenzt.
- Mara Schoeneck aus Teamuebersicht und Standort Lorettoberg entfernt.
- Videotherapie in der MOVIN App freigeschaltet und das neue Erklaervideo anstelle des Coming-Soon-Platzhalters eingebunden.

### [1.1.52] - 2026-10-05

- Clientseitige Navigation repariert: SEO-Fallbacks und React-verwaltete Head-Tags greifen nicht mehr konkurrierend auf dieselben DOM-Elemente zu.

### [1.1.51] - 2026-09-28

- Noemi Stefanski zur Teamuebersicht und zu den Standorten Lorettoberg und Mooswald hinzugefuegt.

### [1.1.50] - 2026-09-28

- Hellen Retuschefleck in Lea Rufs Portraet entfernt und korrigierte Dateien auf allen Teamkarten eingebunden.

### [1.1.49] - 2026-09-27

- Eindeutige routenspezifische Titel beim direkten Aufruf aller Seiten abgesichert.

### [1.1.48] - 2026-09-27

- Doppelte Fallback- und React-Metadaten fuer eine eindeutige SEO-Ausgabe bereinigt.

### [1.1.47] - 2026-09-27

- Startseite fuer die allgemeine Suche nach Physiotherapie in Freiburg gestaerkt und die Lorettoberg-Seite klar als lokalen Standort abgegrenzt.
- Strukturierte Organisationsdaten auf alle MOVIN Standorte erweitert.

### [1.1.46] - 2026-09-07

- Larissas Portraet fuer die Webausgabe optimiert: rund 56 Prozent kleinere Datei bei erhaltener Transparenz und gleichem Ausschnitt. Originaldatei beibehalten.

### [1.1.45] - 2026-09-07

- Saettigung von Larissas Portraet auf Kundenwunsch dezent erhoeht.

### [1.1.44] - 2026-09-07

- Larissa Broghammer ersetzt Lasse Nockemann in den Teamlisten, mit angeglichenem Portraetausschnitt und MOVIN-Look.
- Red-Sparrows- und Artemed-Partnerlinks korrigiert.

### [1.1.44-staging.2] - 2026-09-07

- Larissas freigestelltes Original mit einheitlichem Oberkoerperausschnitt, abgestimmter Helligkeit und bestehenden MOVIN-Hintergruenden und Lichtlinien integriert.
- Portraetgroesse auch auf der Mooswald-Seite angeglichen.

### [1.1.44-staging.1] - 2026-09-07

- Larissa Broghammer mit Portraet und Schwerpunkten Huefte, Knie und Schulter auf "Ueber uns" und am Standort Mooswald eingefuegt; Lasse Nockemann entfernt.
- Partnerlinks fuer Red Sparrows und Artemed auf redsparrows.de und rkk-klinikum.de korrigiert.
- Aktuellen Live-Stand inklusive Heidruns Namenskorrektur auf Staging uebernommen.

### [1.1.43] - 2026-09-05

- Nachnamen von Heidrun Brinkmann auf "Ueber uns" und den Standortseiten Lorettoberg und Mooswald korrigiert.

### [1.1.42] - 2026-08-29

- Neuen EHC-Stadion-Spot unter den Partnern auf der Startseite und auf der Sportphysiotherapie-Seite integriert.
- Video lokal, datenschutzfreundlich und responsiv aufbereitet.
- Return-to-Sport-Kommunikation sowie Lesbarkeit und Kundentext finalisiert.

### [1.1.42-staging.3] - 2026-08-26

- Headline des EHC-Stadion-Spots sprachlich praezisiert und auf dem dunklen Hintergrund lesbar gemacht.
- Stadion-Spot ebenfalls auf der Sportphysiotherapie-Seite mit eigener Return-to-Sport-Einordnung ergaenzt.

### [1.1.42-staging.2] - 2026-08-26

- Neue EHC-Stadionfassung des Sportphysiotherapie-Spots unter "Unsere starken Partner" auf der Startseite integriert.
- Video lokal, responsiv und ohne externe YouTube-Cookies ausgeliefert.

### [1.1.42-staging.1] - 2026-08-26

- Neuer Video-Vorschlag fuer die Sportphysiotherapie mit Return-to-Sport-Botschaft.
- Lokale, responsive und datenschutzfreundliche Videoeinbindung mit optimierter Mediendatei.

### [1.1.41] - 2026-08-24

- Cloudflare Turnstile fuer Kontakt, Bewerbung und digitalen Anamnesebogen integriert.
- Honeypot, Mindest-Ausfuellzeit, IP-Ratenbegrenzung, Inhaltspruefung und Duplikaterkennung kombiniert.
- Staging-/Production-Deployments sowie Datenschutz und Backend-Dokumentation entsprechend erweitert.

### [1.1.40] - 2026-08-04

- Google-Ads-Lead-Conversion fuer erfolgreich gesendete allgemeine Kontaktanfragen integriert.
- Conversion-Ausloesung an erfolgreiche Serverantwort und Marketing-Einwilligung gekoppelt.

### [1.1.39] - 2026-08-04

- Google-Ads-Basistag `AW-702733253` consent-gesteuert integriert.
- Google Consent Mode v2 fuer Analytics und Werbung umgesetzt.
- Cookie-Banner und Datenschutzerklaerung um Google Ads und Conversion-Messung ergaenzt.

### [1.1.38] - 2026-08-03

- Optionale, nicht sichtbare BCC-Sicherungskopie von Bewerbungen an ein separates internes MOVIN-Bewerbungspostfach ergaenzt.
- Staging- und Production-Deployments um das geschuetzte Secret `CAREER_BACKUP_RECEIVER_EMAIL` erweitert.
- Datenschutzerklaerung und Backend-Dokumentation an die interne Sicherungszustellung angepasst.

### [1.1.37] - 2026-08-03

- Neue FAQ zur Sportphysiotherapie und zur Partnerschaft mit Red Sparrows Freiburg sowie EHC Freiburg ergaenzt.
- Anzahl der praxisrelevanten FAQ-Antworten dynamisch aus den vorhandenen Fragen berechnet.

### [1.1.36] - 2026-07-29

- Aktuelle Portraits von Lena Prell und Theresa Maier auf der Mooswald-Seite eingebunden.
- Beide Bilder auf den Oberkoerper-Ausschnitt, Personenmassstab und neutralgrauen Hintergrund der bestehenden Standortserie abgestimmt.

### [1.1.36-staging.2] - 2026-07-28

- Standortportraits von Lena Prell und Theresa Maier vom engen Headshot auf den Oberkoerper-Ausschnitt der bestehenden Mooswald-Teamserie umgestellt.
- Neutralen grauen Portraithintergrund sowie Kopfraum und unteren Bildabschluss an die vorhandenen Standortbilder angeglichen.

### [1.1.36-staging.1] - 2026-07-28

- Eigene runde Standortportraits aus den aktuellen Freistellern fuer Lena Prell und Theresa Maier erstellt.
- Gesichtsgroesse, Augenlinie, Kopfabstand und Schulteranschnitt fuer die Mooswald-Teamkacheln vereinheitlicht.
- Alte Mooswald-Bildquellen durch die neuen Standortportraits ersetzt.

### [1.1.35] - 2026-07-28

- Theresa Maiers Portrait auf das einheitliche Teamraster gebracht und farblich an die bestehende Serie angeglichen.
- Theresa Maier am Standort Mooswald mit Portrait und den Fachgebieten Ellenbogen, Kiefer und Hand ergaenzt.
- Lena Prell am Standort Mooswald mit den Fachgebieten Huefte, Knie und Schulter aktualisiert.

### [1.1.35-staging.1] - 2026-07-28

- Theresa Maiers hochaufgeloesten Freisteller auf dasselbe 1800-x-1800-Raster wie die bestehenden Teamfotos gebracht.
- Bildausschnitt, Kopfhoehe, Shirtweiss, Hautton und Farbabstimmung an die Teamserie angeglichen; bisherige Webdatei bleibt als Rueckfalloption erhalten.
- Theresa Maier am Standort Mooswald mit Portrait und den Fachgebieten Ellenbogen, Kiefer und Hand ergaenzt.
- Lena Prell am Standort Mooswald mit den Fachgebieten Huefte, Knie und Schulter aktualisiert.

### [1.1.34] - 2026-07-28

- Frueher indexierte Seite `/stadtbeste-physiotherapie/` im aktuellen MOVIN Design und unter ihrer bestehenden URL rekonstruiert.
- Canonical, strukturierte Daten, Sitemap, Serverrouting und interne Verlinkung fuer die historische Auszeichnungsseite ergaenzt.
- Theresa Maier mit vorbereitetem Teambild und neutralen Platzhalterangaben im Bereich "Ueber uns" aufgenommen.
- Experimentellen scrollbaren Video-Hero verworfen; die Startseite behaelt den bisherigen Production-Hero.

### [1.1.34-staging.2] - 2026-07-28

- Frueher indexierte Seite unter `/stadtbeste-physiotherapie/` im aktuellen MOVIN Design rekonstruiert.
- Historische Auszeichnungen aus 2016 und 2017 transparent eingeordnet und mit aktuellen Standorten und Leistungen verknuepft.
- Canonical, strukturierte Daten, Sitemap, Serverrouting und interne Verlinkung fuer den Erhalt der alten URL ergaenzt.

### [1.1.34-staging.1] - 2026-07-27

- Theresa Maier mit vorbereitetem Teambild und Platzhalterangaben im Bereich "Ueber uns" ergaenzt.
- Scrollbaren Video-Hero der Startseite aus dem Staging entfernt und die bisherige statische Live-Variante wiederhergestellt.

### [1.1.33] - 2026-07-21

- Internes GA4-Dashboard ueber einen kostenlosen, geschuetzten PHP-Endpunkt auf dem bestehenden IONOS-Webhosting angebunden.
- Analytics-Zugangsdaten werden erst im Deployment aus GitHub-Environment-Secrets erzeugt und bleiben ausserhalb des Repositorys.
- Weisse MOVIN-Wortmarke fuer bessere Lesbarkeit auf der 404-Seite eingesetzt.

### [1.1.32] - 2026-07-21

- GA4-Konfiguration direkt mit der bestehenden MOVIN Property und dem Webstream abgeglichen.
- Analytics-Befehlsqueue auf das von Googles Standardsnippet verwendete Format vereinheitlicht.
- Datenschutzkonformes Laden von Analytics erst nach Einwilligung unveraendert beibehalten.

### [1.1.31] - 2026-07-17

- Teamstatus "Mutterschutz" an allen betroffenen Stellen konsistent in "Elternzeit" geaendert.
- Digitalen Anamnesebogen als druckoptimiertes A4-PDF mit auswaehlbarem Text und vektorbasierten Formelementen neu aufgebaut.
- Farbige MOVIN Bild-/Wortmarke als echtes SVG in die PDF-Ausgabe integriert.
- Beschriftungen, Abstaende und Skalen der PDF-Ausgabe fuer bessere Lesbarkeit ueberarbeitet.

### [1.1.30] - 2026-07-15

- Markierte Bereiche der Koerperkarte werden direkt im Formular mit eindeutigen Bezeichnungen fuer Seite und Ansicht angezeigt.
- Freiwillige Patienten-Kopie des Anamnesebogens als separate PDF-E-Mail ergaenzt, ohne Empfaengeradressen offenzulegen.
- Erfolgsanzeige und Datenschutzhinweise um den Versand der persoenlichen PDF-Kopie erweitert.

### [1.1.29] - 2026-07-14

- PDF-Download und E-Mail-Versand des digitalen Anamnesebogens stabilisiert.
- PDF-Seiten ohne abgeschnittene Formularinhalte auf A4 eingepasst und die mobile Typografie aller sechs Schritte geprueft.
- Ladeanzeige, Versand-Timeout und konkrete Fehlermeldungen fuer Rate-Limit, Dateigroesse und Mailserver ergaenzt.

### [1.1.28] - 2026-07-14

- React- und Server-404 im MOVIN-Design mit Teal-to-Mint-Verlauf, sichtbarer Wortmarke und Markentypografie neu gestaltet.
- 404-Navigation auf Startseite und Kontakt responsiv und kontrastreich umgesetzt.

### [1.1.27] - 2026-07-14

- Bestaetigte Umsatzsteuer-ID in das Impressum aufgenommen.

### [1.1.26] - 2026-07-14

- Verlinkten Andreas-Boehler-Credit im Impressum um die Bezeichnung "Movie-/Art-Director/Fotograf" erweitert.

### [1.1.25] - 2026-07-14

- Telemedizin-Coming-Soon-Bereich und zugehoerige Feature-Vorschau auf Kundenwunsch wiederhergestellt.
- Sichtbaren "Video folgt"-Fallback fuer fehlende oder ausgefallene App-Videos wieder aktiviert.

### [1.1.24] - 2026-07-14

- Oeffentliche Seiten vollstaendig auf sichtbare Platzhalter und unfertige Dummy-Inhalte geprueft.
- Fehlenden Umsatzsteuer-ID-Platzhalter, Telemedizin-Coming-Soon-Inhalte und die ungenutzte Seite-im-Aufbau entfernt.
- Formularhinweise neutralisiert und den App-Video-Fallback ohne sichtbaren "Video folgt"-Text gestaltet.

### [1.1.23] - 2026-07-14

- Impressum um Handelsregisternummer, Geschaeftsfuehrer, inhaltlich Verantwortlichen sowie den verlinkten Hinweis zu Gestaltung und technischer Administration vervollstaendigt.
- Nicht existente Adresse `info@movin-freiburg.de` im Impressum, Datenschutz und FAQ vollstaendig durch `kontakt@movin-freiburg.de` ersetzt.
- Neues Favicon-Paket aus der offiziellen MOVIN-Bildmarke als SVG, PNG, ICO und Apple-Touch-Icon erstellt und auch auf der eigenstaendigen 404-Seite eingebunden.

### [1.1.22] - 2026-07-14

- Gebrandete 404-Seite mit Links zur Startseite und zum Kontakt ergaenzt.
- Unbekannte Adressen liefern ueber Apache jetzt einen echten HTTP-404 statt einer indexierbaren Platzhalterseite.
- Den Bereich "Haeufige Themen" auf der FAQ-Seite mobil aus dem Sticky-Verhalten geloest, damit er normal mitscrollt.
- FAQ-Angabe zur gesetzlichen Zuzahlung ab 2027 auf weiterhin 10 % des Rezeptwertes plus 15 Euro je Verordnung aktualisiert.

### [1.1.21] - 2026-07-13

- Google Analytics auf die bestehende GA4-Mess-ID `G-V6PKV5XVJL` umgestellt, damit die historische Datenreihe der bisherigen WordPress-Seite fortgefuehrt wird.
- Internes Analytics-Dashboard und Environment-Dokumentation auf die zugehoerige Property-ID `391939422` abgeglichen.
- Consent-gesteuertes Laden von GA4 unveraendert beibehalten.

### [1.1.20] - 2026-07-13

- Production-Deployment nach Aktualisierung der GitHub-Environment-Secrets erneut ausgeloest.
- Die in `1.1.19` ergaenzten 301-Weiterleitungen werden damit in das korrigierte Live-Ziel uebertragen.

### [1.1.19] - 2026-07-13

- 29 relevante alte WordPress-URLs per permanentem 301-Redirect auf die jeweils passende neue Standort-, Leistungs-, Digital-, Termin-, Karriere- oder Datenschutzseite umgeleitet.
- Bestehende Weiterleitung der ehemaligen Knie-/Schulter-Leistungsseite beibehalten.
- Unpassende Altseiten werden bewusst nicht pauschal auf die Startseite umgeleitet, um Soft-404-Signale zu vermeiden.

### [1.1.18] - 2026-07-12

- Auf Staging gepruefte Optimierung des Bewerbungs-PDF-Versands nach Production uebernommen.
- Endlose Ladeanzeige durch ein verbindliches 60-Sekunden-Timeout verhindert.
- Uploadgrenzen fuer stabilen SMTP-Versand auf 10 MB pro PDF und 15 MB gesamt angepasst.
- Status- und Fehlermeldungen fuer Vorbereitung, Versand, Zeitueberschreitung und Rate-Limit verbessert.

### [1.1.18-staging.1] - 2026-07-12

- Bewerbungs-PDF-Versand gegen endlose Ladeanzeigen abgesichert.
- Browser-Timeout von 60 Sekunden mit verstaendlicher Rueckmeldung eingefuehrt.
- Uploadgrenzen fuer zuverlaessigen E-Mail-Versand auf 10 MB pro PDF und 15 MB gesamt angepasst.
- Statusmeldungen an den tatsaechlichen Ablauf aus PDF-Vorbereitung und E-Mail-Uebertragung angeglichen.

### [1.1.17] - 2026-07-12

- Vollstaendig geprueften Staging-Stand nach Production uebernommen.
- PHP-Backend fuer Kontakt, Bewerbung und digitalen Anamnesebogen auf IONOS bereitgestellt.
- Authentifizierten IONOS-SMTP-Versand inklusive PDF-Anhaengen aktiviert.
- Serverseitige Validierung, Einwilligungspruefung, PDF-Limits, Origin-Schutz, Honeypot und Rate-Limit integriert.
- Staging- und Production-Deployments mit getrennten GitHub-Environments und Secrets eingerichtet.

### [1.1.17-staging.5] - 2026-07-12

- Staging nach Eintragung der IONOS-SMTP-Secrets neu ausgeloest.
- Kontrollierter End-to-End-Test fuer Kontakt, Bewerbung und digitalen Anamnesebogen vorbereitet.

### [1.1.17-staging.4] - 2026-07-12

- Formularaufrufe nach realem IONOS-Test auf direkte PHP-Endpunkte umgestellt.
- PHP-Ausfuehrung und Zugriffsschutz fuer SMTP-Konfiguration auf Staging bestaetigt.
- Ohne SMTP-Zugangsdaten antworten die Formulare erwartungsgemaess mit HTTP 503.

### [1.1.17-staging.3] - 2026-07-12

- PHP-Backend fuer Kontaktformular, Bewerbungen und digitalen Anamnesebogen auf dem IONOS-Webhosting entwickelt.
- IONOS-SMTP-Versand ueber PHPMailer vorbereitet; Zugangsdaten werden erst im Deployment aus GitHub-Environment-Secrets erzeugt.
- Serverseitige Validierung, Einwilligungspruefung, PDF-Limits, Origin-Schutz, Honeypot und Rate-Limit ergaenzt.
- GitHub Actions um PHP-Syntaxpruefung vor jedem Staging- und Production-Upload erweitert.
- Einrichtung und benoetigte Secrets in [FORMULAR_BACKEND.md](./FORMULAR_BACKEND.md) dokumentiert.

### [1.1.17-staging.2] - 2026-07-12

- Staging-Deployment nach Korrektur des relativen FTP-Zielverzeichnisses erneut ausgeloest.
- Upload verwendet weiterhin das isolierte GitHub-Environment `Staging`; die Ordnerstruktur wird nun vom dort gesetzten `FTP_TARGET_DIR` bestimmt.
- Keine inhaltlichen Website-Aenderungen gegenueber `1.1.17-staging.1`.

### [1.1.17-staging.1] - 2026-07-11

- Dauerhaften Branch `develop` fuer gepruefte Staging-Staende eingefuehrt.
- Eigenen GitHub-Actions-Workflow fuer automatische Deployments in das Environment `Staging` angelegt.
- Staging-Deployment verwendet ausschliesslich die im Environment `Staging` hinterlegten SFTP-/FTPS-Secrets.
- Production-Workflow bleibt auf `main` und das Environment `Production` begrenzt.

### [1.1.16] - 2026-07-11

- IONOS-Staging unter `staging.movin-freiburg.de` technisch geprueft: Startseite, HTTPS und Assets funktionieren.
- Apache-Rewrite um die von IONOS benoetigte `RewriteBase` ergaenzt, damit direkte React-Unterseiten nicht mehr mit Fehler 500 abbrechen.
- API-Pfade vom statischen React-Fallback ausgenommen.
- Staging-Subdomain per `X-Robots-Tag` auf `noindex, nofollow` gesetzt, ohne die spaetere Produktionsdomain zu blockieren.

### [1.1.15] - 2026-07-10

- Ersten GitHub-Actions-Deploymentlauf ausgewertet: Secrets, Installation, TypeScript-Pruefung und Build wurden erfolgreich bestaetigt.
- Pfaduebergabe an den SFTP-/FTPS-Client korrigiert, damit der erzeugte `dist`-Ordner ohne literal interpretierte Anfuehrungszeichen hochgeladen wird.

### [1.1.14] - 2026-07-10

- Automatisches Production-Deployment zu IONOS ueber GitHub Actions vorbereitet.
- Deployment unterstuetzt SFTP auf Port 22 sowie FTPS auf Port 21 und nutzt ausschliesslich geschuetzte Environment-Secrets.
- Build, TypeScript-Pruefung und Vollstaendigkeitspruefung der Deployment-Konfiguration laufen vor jedem Upload.
- Apache-Fallback fuer direkte Aufrufe der React-Unterseiten sowie die bestehende Knie-/Schulter-Weiterleitung ergaenzt.
- Erster Upload arbeitet ohne Remote-Loeschungen, damit der vorhandene Webspace kontrolliert getestet werden kann.

### [1.1.13] - 2026-07-07

- Sprachkonsistenz weiter bereinigt: Startseiten-FAQ und Digital-Anamnesebogen-Kachel auf einheitliche Sie-Ansprache korrigiert.
- Performance-Bundling optimiert: schwere Unterseiten wie Karriere, Anamnesebogen, Training, MOVIN App, KI und Ueber uns werden in eigene Chunks getrennt.
- Podcast- und Instagram-Bereich auf der Startseite werden lazy geladen.
- Build-Warnung zu uebergrossen Haupt-Chunks beseitigt; Haupt-JavaScript deutlich reduziert.
- Datenschutz gegen den digitalen Anamnesebogen geprueft: eigener Abschnitt zu Gesundheitsdaten, PDF-Erzeugung, Empfaenger, Zweck, Dienstleistern und Aufbewahrung ist vorhanden.
- Karriereseite auf Kundenwunsch wieder mit der Bezeichnung "Schueler-/Studenten-Aushilfe (m/w/d)" gefuehrt.

### [1.1.12] - 2026-07-06

- SEO/GEO-Runde umgesetzt: alte Knie-/Schulter-Leistungsseite entfernt, Sitemap aktualisiert und 301-Weiterleitung auf die Leistungsuebersicht vorbereitet.
- Doppelte Meta-Description im serverseitigen Rendering bereinigt.
- Standortseiten mit erweiterten LocalBusiness-Daten fuer Geo-Koordinaten und standortspezifische Einzugsgebiete gestaerkt.
- Leistungsdetailseiten um sichtbare Kurz-FAQ-Bloecke und FAQPage-JSON-LD erweitert.
- Karriereseite alters- und DEI-sensibler formuliert: Aushilfe-Titel neutralisiert, "junges Team" ersetzt, Sie-Ansprache bereinigt und Gleichbehandlungssatz ergaenzt.

### [1.1.11] - 2026-07-06

- MOVIN-App-Videos im Bereich "Die App in Aktion" als reine Autoplay-Darstellung gesetzt, damit Touch-Scrolling auf Mobile nicht mehr am Handyvideo haengen bleibt.

### [1.1.10] - 2026-07-06

- MOVIN-App-Feature-Videos responsiv geprueft und die Videodarstellung so angepasst, dass Videos und Fallbacks auf Mobile, Tablet und Desktop proportional bleiben und nicht aus der sichtbaren Hoehe laufen.
- Ueber-uns-Grafik "Der Mensch im Mittelpunkt" responsiv nachjustiert: mehr Abstand um das Zentrum, keine Bubble-Ueberlappungen und ruhigere Typografie im Zentrum.

### [1.1.9] - 2026-07-05

- Neue Standortvideos fuer Lorettoberg, Mooswald und Europa-Park Rust DSGVO-konform eingebunden.
- Mobile Darstellung im MOVIN-App-Bereich "Die App in Aktion" korrigiert, damit das Handyvideo nicht mehr abgeschnitten wird.
- Skillcourt-Bild auf der Trainingsseite auf das originale Kundenmotiv umgestellt und als optimiertes WebP eingebunden.

### [1.1.8] - 2026-07-03

- FAQ-Seite mit neuen und aktualisierten Antworten zu Rezeptpflicht, Selbstzahlern, Beschwerdebildern, MLD, Kindern/Jugendlichen, Hausbesuchen, Oeffnungszeiten und Rust ergaenzt.
- MOVIN-App-Mockup aktualisiert und auf der Startseite mit Scroll-/Floating-Animation versehen.
- KI-Physiotherapie-Abschnitt "Mensch und Technologie" ueberarbeitet.
- Leistungsseite bereinigt: Knie-/Schulter-Verweise entfernt, Lymphdrainage-Texte und Checkpunkte aktualisiert, Personal-Training-Text bereinigt.
- Training korrigiert: Y-Balance-Test-Bild zu Return to Work/Sport/Competition verschoben, Skillcourt-Bild wiederhergestellt und optisch kraeftiger bearbeitet.
- Karriereseite bereinigt: Taetigkeitsfelder wieder auf fuenf reduziert und Bewerbungsformular-Platzhalter neutralisiert.
- WhatsApp-CTA auf die neue Mobilnummer umgestellt.

### [1.1.7] - 2026-07-03

- Social-/WhatsApp-Previewbild auf das neue Mareike/MOVIN-Motiv umgestellt.
- Preview-Bild als optimiertes 1200x630 JPEG unter `/og-image.jpg` bereitgestellt.
- Trainingsseite nutzt dasselbe Motiv als optimiertes Hero-WebP.
- GA4 Property ID `543894426` und Service-Account-E-Mail fuer das interne Analytics-Dashboard dokumentiert.
- Hinweis zur Aktivierung der Google Analytics Data API im Google-Cloud-Projekt `movin-501211` ergaenzt.

### [1.1.6] - 2026-07-02

- Interne Unterseite `/intern/google-statistiken/` fuer Google-Analytics-Kennzahlen angelegt.
- Server-API fuer echte GA4 Data API Werte vorbereitet.
- Dashboard mit Zugriffscode, Zeitraum-Auswahl, Kennzahlenkarten, Tagesverlauf, Quellen, Geraeten und Top-Seiten umgesetzt.
- Dashboard auf `noindex, nofollow` gesetzt.
- `.env.example` und README um die benoetigten GA4-/Service-Account-Variablen erweitert.

### [1.1.5] - 2026-07-02

- Social-Preview-Bild fuer geteilte Links auf die MOVIN Bildmarke mit weissem Hintergrund umgestellt.
- Open-Graph- und Twitter-Metadaten fuer WhatsApp, LinkedIn, Facebook und weitere Link-Vorschauen ergaenzt.
- Google Analytics / GA4 Tag `G-ZS80MQPC9Z` eingebunden.
- GA4 wird erst nach aktiver Zustimmung zur Kategorie "Analyse & Statistik" geladen.
- Datenschutzseite und Cookie-Banner entsprechend aktualisiert.

### [1.1.4] - 2026-07-02

- Startseiten-Loader mit neuem MOVIN SVG-Logo aufgebaut.
- Logoanimation verfeinert: erst die vier linken Swipes der Bildmarke, danach Figur, Wortmarke und Claim.
- Loader-Intro ruhiger gestaltet: Page-Transition-Farbverlauf blendet ein, danach animiert das Logo.
- Medienbestand weiter optimiert und WebP-/MP4-Assets fuer bessere Ladezeiten nachgezogen.
- Datenschutz-/Cookie- und Inhaltskorrekturen aus der laufenden Kundenabstimmung weiter gepflegt.

### [1.1.3] - 2026-07-01

- Mooswald-Galerie: leeres Trainingsraumbild durch ein aktiveres MAM-Bild mit Betreuung am Trainingsgeraet ersetzt.
- Neues Mooswald-Bild als optimiertes WebP im Website-Asset-Ordner abgelegt.

### [1.1.2] - 2026-07-01

- Neues iPhone-Mockup fuer den MOVIN App Bereich auf der Startseite eingebunden.
- Dasselbe Mockup im Hero Header der MOVIN App Detailseite verwendet.
- App-Mockup-Asset in den Website-Bilderordner uebernommen und Alt-Texte angepasst.

### [1.1.1] - 2026-06-30

- Globale Page-Transition fuer interne Seitenwechsel erweitert.
- Terminseite bereinigt: Doctolib-Verweise entfernt, Standortbuttons fuehren jetzt zur MOVIN App Download-Box.
- Karriere-Video auf datenschutzfreundliche `youtube-nocookie`-Einbindung umgestellt.
- YouTube-Fallbacktext auf der Karriereseite neutralisiert.
- README fuer GitHub mit Website-/App-Beschreibung, Changelog-Auszug und Versionierungsregeln neu aufgebaut.

### [1.1.0] - 2026-06-29

- MOVIN App-Bereich mit neuen App-Screens, perspektivischem Smartphone-Mockup und aktualisierten Feature-Medien ueberarbeitet.
- Teamdarstellung auf der Ueber-uns-Seite mit Standortdaten abgeglichen und als bewegter Designvorschlag mit Freistellern und Light-Trails weiterentwickelt.
- Standortbilder fuer Lorettoberg, Mooswald und Rust aktualisiert.
- Leistungs- und Trainingsseiten visuell ueberarbeitet, inklusive neuer Hero-Bilder, besserer Kontraste und vereinfachter PDF-/Download-Logik.
- Karrierebereich mit PDF-Downloads, Formularhinweisen, Stellenangeboten und einheitlicher Ansprache weiter finalisiert.
- Reviews, SEO-Grundlagen, strukturierte Daten, Medienoptimierungen und Formularziele weiter gepflegt.

### [1.0.0] - 2026-06-19

- Erster versionierter Pre-Live-Stand nach umfangreicher Umsetzung der Kundekorrekturen.
- KI-Physiotherapie, Training, Karriere, MOVIN App, Ueber uns, Leistungen und Standorte in das neue Design uebertragen.
- Medien, PDFs, App-Videos, SEO-Struktur, Formularziele und Datenschutzgrundlagen ergaenzt.
- Build-, Lint- und lokale Seitenpruefungen erfolgreich abgeschlossen.

## Versionierung

Bei jedem Push auf GitHub wird kuenftig mitgepflegt:

1. `CHANGELOG.md` aktualisieren.
2. README-Changelog-Auszug aktualisieren.
3. Version in `package.json` hochsetzen.
4. Commit erstellen.
5. Git-Tag setzen, zum Beispiel `v1.1.1`.
6. Branch und Tag pushen.

Kleine Korrekturen werden als Patch-Versionen gefuehrt, zum Beispiel `1.1.1`. Groessere neue Seiten oder Funktionsbloecke werden als Minor-Versionen gefuehrt, zum Beispiel `1.2.0`.

## Lokal starten

**Voraussetzung:** Node.js

```bash
npm install
npm run dev
```

Lokale URL:

```text
http://localhost:3000/
```

## Internes Analytics-Dashboard

Die interne Unterseite fuer Google Analytics Kennzahlen ist erreichbar unter:

```text
/intern/google-statistiken/
```

Damit echte GA4-Daten angezeigt werden, muessen serverseitig folgende Variablen gesetzt sein:

```text
GA4_PROPERTY_ID=391939422
GOOGLE_SERVICE_ACCOUNT_EMAIL=movin-550@movin-501211.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY=
ANALYTICS_DASHBOARD_TOKEN=
```

Der Google Service Account muss in der GA4 Property Leserechte erhalten. Zusaetzlich muss im Google-Cloud-Projekt `movin-501211` die Google Analytics Data API aktiviert sein. `ANALYTICS_DASHBOARD_TOKEN` ist der interne Zugriffscode fuer die Dashboard-Seite.

## Qualitaetschecks

Vor Releases oder groesseren Pushes ausfuehren:

```bash
npm run lint
npm run build
```

## Hinweise zum Livegang

- Bestehende Google-URLs sollten erhalten bleiben oder per dauerhaftem `301`/`308` Redirect sauber weitergeleitet werden.
- Besonders wichtig ist die bestehende KI-Physiotherapie-URL, damit vorhandene Rankings nicht verloren gehen.
- Nach dem Deployment sollten Sitemap, Canonicals, Redirects, Kontaktformulare, Uploads und externe Medien live getestet werden.
