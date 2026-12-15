/*
 * ============================================================================
 * Clavis Explorer – Update News (Changelog)
 * ============================================================================
 *
 * ANLEITUNG ZUM ERGÄNZEN NEUER EINTRÄGE (Kopiervorlage):
 * 1. Kopiere den folgenden Block und füge ihn GANZ OBEN direkt nach
 *    "window.CLAVIS_UPDATE_NEWS = [" ein (neuester Eintrag immer zuerst!).
 * 2. Vergib eine eindeutige "id" (z. B. Datum + kurzes Stichwort). Sobald sich
 *    die oberste "id" ändert, sehen Bestandsnutzer automatisch das NEU-Badge
 *    und das dezente Update-News-Banner.
 * 3. WICHTIG: Erhöhe anschließend auch "CACHE_NAME" in der Datei "sw.js" um 1
 *    (z. B. von v7 auf v8), damit der Service Worker das Update ausliefert.
 *
 * Kopiervorlage:
 * {
 *     id: '2026-12-20-kurzer-titel',
 *     date: '2026-12-20',
 *     version: 'v1.0.5',
 *     title: 'Kurze Überschrift zum Update',
 *     items: [
 *         'Erste Neuerung oder Verbesserung kurz beschrieben.',
 *         'Zweite Neuerung oder Fehlerbehebung kurz beschrieben.'
 *     ]
 * },
 * ============================================================================
 */

window.CLAVIS_UPDATE_NEWS = [
    {
        id: '2026-12-15-simultaneous-alarms',
        date: '2026-12-15',
        version: 'v1.0.4',
        title: 'Verbesserte gleichzeitige Alarme & Update News',
        items: [
            'Verbesserte gleichzeitige Timer-, Kalender- und To-Do-Alarme durch Web-Audio-Mehrkanal-Wiedergabe, robusten HTML5-Fallback sowie zuverlässiges Mobile-Keep-Alive (inkl. optimierter iOS-/iPadOS- und Android-Kompatibilität).',
            'Verlängertes Wiederholungsintervall beim Kalender-Alarm (6 Sekunden), damit der vollständige Alarmton sauber und ungekürzt abgespielt wird.',
            'Neues Update-News-System (Changelog) direkt im Hauptmenü mit eigenständiger Vollansicht sowie dezentem Hinweis-Banner und Badge bei neuen Updates.'
        ]
    },
    {
        id: '2026-11-28-release-v1-0',
        date: '2026-11-28',
        version: 'v1.0',
        title: 'Erstveröffentlichung Clavis Explorer RE v1.0',
        items: [
            'Vollständig anpassbare Startseite und installierbare PWA mit beliebig vielen Tabs, flexiblen Mehrspalten-Widgets, Drag & Drop sowie Offline-Unterstützung.',
            'Produktivitäts-Widgets: Lesezeichen & Bookmark-Finder, formatierbare Notizen, To-Do-Listen mit Alarmen, Kalender mit Terminerinnerungen, Timer/Stoppuhr sowie Taschenrechner.',
            'Medien- & Informations-Widgets: Web-Radio mit lokaler Aufnahmefunktion, TV-/Videoplayer (Live-TV-Streams & lokale Videos), Browser-Slideshow, Bilderrahmen, Audioplayer, Wetter-Anzeige, RSS-Laufband & RSS-Feeds, Wikipedia-Widget, Übersetzer mit Sprachausgabe, Zitat des Tages, Frag den Würfel und KI-Assistent.',
            'Datenschutz im Fokus: Alle Einstellungen, Layouts und Inhalte werden rein lokal im Browser (localStorage & IndexedDB) gespeichert und lassen sich jederzeit per JSON-Export/-Import sichern.'
        ]
    }
];
