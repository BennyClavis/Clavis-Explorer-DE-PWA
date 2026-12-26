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
        id: '2026-12-26-browser-slideshow-folder-export-import',
        date: '2026-12-26',
        version: 'v1.0.9',
        title: 'Browser-Slideshow Widget: Ordnerliste exportieren & importieren (.json)',
        items: [
            'Neue Menüpunkte „Ordnerliste exportieren (.json)“ (Standard-Dateiname „Meine Ordner.json“) und „Ordnerliste importieren (.json)“ direkt im Widget-Menü der Browser-Slideshow – inklusive Sicherung von Anzeigedauer, Übergangseffekt und dynamischer Platzierung.',
            'Intelligenter lokaler Handle-Cache in der IndexedDB (SlideshowDB v3): Bereits bekannte Ordner lassen sich beim Wechseln zwischen verschiedenen Ordner-Sets (z. B. Urlaub.json / Familie.json) im selben Browser direkt wiederherstellen.',
            'Komfortable Wiederherstellung nach Browser-Reset oder auf einem neuen Gerät: Noch nicht verknüpfte Ordner aus der importierten JSON erscheinen übersichtlich mit eigenem „📂 Verknüpfen“-Button sowie dem neuen Button „🔍 Überordner automatisch zuordnen“, um alle passenden Unterordner in einem gemeinsamen Hauptordner mit nur einem Klick wieder zu verbinden.',
            'Hinweis zu Firefox: Da Firefox die File System Access API (dauerhafte Ordner-Handles in der IndexedDB) aktuell noch nicht unterstützt, lassen sich importierte Ordner in Firefox technisch bedingt nur für die laufende Sitzung zuordnen und müssen nach einem Neustart ggf. einzeln neu verknüpft werden. In Chromium-Browsern (z. B. Chrome, Brave, Edge, Vivaldi) funktioniert die dauerhafte Wiederherstellung inkl. automatischer Überordner-Zuordnung vollständig.'
        ]
    },
    {
        id: '2026-12-21-yt-vmusic-flow-widget',
        date: '2026-12-21',
        version: 'v1.0.8',
        title: 'Neues YT-VMusic Flow Widget (YouTube-Video Music Flow Player)',
        items: [
            'Neues eigenständiges Musikplayer-Widget „YT-VMusic Flow“ (über das Tab-Menü „Widgetvorlagen“ verfügbar) für endlose Musik-Flows über die offizielle YouTube Data API v3 und den offiziellen 16:9 YouTube IFrame Player.',
            'Neues Eingabefeld für den eigenen kostenlosen YouTube Data API v3 Schlüssel direkt im Hauptmenü unter „Menüoptionen“ (inkl. lokalem Speicher, Backup-Export/-Import und intelligentem 24h-Such-Cache zum Schutz des Tageskontingents).',
            'Kompakter 3-Wege-Umschalter direkt im Widget-Header („🔒 Privat“ über youtube-nocookie.com → „▶ YT-Konto“ über youtube.com für YouTube Premium → „📱 YT-App“ zum Übergeben der kompletten geladenen Flow-Warteschlange mit bis zu 50 Titeln direkt an die YouTube-App für werbefreie Hintergrundwiedergabe unterwegs) sowie komplette Steuer- und Lautstärkeleiste (inkl. Mausrad-Regelung).',
            'Unterbrechungsfreie Wiedergabe bei Layout-Wechseln: Laufende YouTube-Widgets (YT-VMusic Flow & YouTube RSS-Feed) laufen beim Maximieren/Verkleinern des Browserfensters sowie beim Verschieben per Drag & Drop nahtlos weiter, ohne von vorne zu starten.',
            'Aufklappbare Flow-Menüs (standardmäßig kompakt zugeklappt) für alle 15 Stimmungen & Anlässe und alle 26 Genres mit Mehrfachauswahl, buntem Multi-Genre- & Stimmungs-Mix (Round-Robin über mehrere Kombinationen), Komplexitäts-Buttons (1–5) vor allen drei Shuffle-Buttons (🔀) sowie klickbarem Status-Indikator (Grün/Gelb/Rot) zum aktiven Laden und Neu-Mischen.',
            'Integrierte Flow-Extras: Entdecker-Mix-Regler (❤️ Favoriten ↔ ✨ 100 % Neu entdecken), Track-Längen-Filter (≤10m / ≤6m / Alle) zum Sperren langer Stunden-Mixe inkl. Künstler-Abwechslung, optionaler KI-Musik-Filter (KI / KI✕), lokale ❤️ Favoritenliste, 🚫 lokale Sperrliste für einzelne Titel oder ganze Kanäle sowie automatisches Überspringen nicht einbettbarer Videos.'
        ]
    },
    {
        id: '2026-12-19-youtube-player-mode-toggle',
        date: '2026-12-19',
        version: 'v1.0.7',
        title: 'YouTube RSS-Feed-Widget: Umschalter zwischen Datenschutzmodus & YouTube-Konto / Premium',
        items: [
            'Neuer Umschalt-Button („🔒 Privat“ ↔ „▶ YT-Konto“) direkt neben dem Shorts-Filter im YouTube RSS-Feed-Widget sowie synchronisiert in der Großansicht (Theater-Modus).',
            'Im Standardmodus „🔒 Privat“ lädt der Player wie gewohnt im erweiterten Datenschutzmodus über youtube-nocookie.com ohne vorherige Tracking-Cookies.',
            'Im Modus „▶ YT-Konto“ wechselt der Player auf den regulären YouTube-Player (youtube.com), sodass dein im Browser eingeloggtes YouTube-Konto bzw. YouTube Premium erkannt wird – ideal, um Videos direkt mit deinem YouTube-Premium-Abo werbefrei anzusehen. Die Einstellung wird pro Widget gespeichert und übernimmt beim Umschalten automatisch die aktuelle Wiedergabeposition.'
        ]
    },
    {
        id: '2026-12-18-youtube-shuffle-autoplay-channel-id',
        date: '2026-12-18',
        version: 'v1.0.6',
        title: 'YouTube Zufallswiedergabe & Autoplay + Neues YouTube Kanal-ID Finder Widget',
        items: [
            'Neue Umschalt-Buttons für Zufallswiedergabe (Shuffle) und Autoplay direkt links neben dem Mülleimer-Symbol in der Fußleiste des YouTube RSS-Feed-Widgets (synchronisiert mit der Großansicht / Theater-Ansicht) – inklusive gespeicherter Einstellungen und intelligentem Wiedergabeverlauf.',
            'Nahtlose Videoübergänge per YouTube IFrame loadVideoById direkt im aktiven Player, damit das automatische Abspielen des nächsten Videos flüssig und ohne Neuladen des Players funktioniert – optimiert für Desktop & Android.',
            'Neues eigenständiges YouTube Kanal-ID Finder Widget (über das Tab-Menü „Widgetvorlagen“ verfügbar): Beliebige YouTube-Kanal-URL, ein @Handle oder einen Video-Link einfügen, die zugehörige UC… Kanal-ID ermitteln, mit einem Klick in die Zwischenablage kopieren und den gespeicherten Verlauf verwalten oder leeren.'
        ]
    },
    {
        id: '2026-12-16-youtube-rss-widget',
        date: '2026-12-16',
        version: 'v1.0.5',
        title: 'Neues YouTube RSS-Feed-Widget mit integriertem Player',
        items: [
            'Neues eigenständiges YouTube RSS-Feed-Widget (über das Tab-Menü „Widgetvorlagen“ verfügbar), während das bestehende RSS-Feed-Widget unverändert bleibt.',
            'Automatische RSS-Pfad-Erkennung für YouTube-Kanäle (@Handle, /channel/, /user/, /c/, Video-Links oder UC-ID) und Playlists (Playlist-Links oder PL-ID) direkt im Feed-Manager inkl. Sortierung per Drag & Drop, ▲/▼-Buttons und A–Z-Button.',
            'Integrierter YouTube-Player im Inoreader-Stil direkt im Widget sowie umschaltbare Großansicht (Split-View mit Player, Videobeschreibung und Videoliste) inkl. Lautstärkeregelung links unten am Videofenster (mit Mausrad-Steuerung & Stummschaltung), Kanal-/Playlist-Filter, Sortierauswahl und Shorts-Filter.',
            'Vertraute Gelesen-Funktionen: Videos lassen sich durchstreichen (automatisch beim Abspielen oder manuell per Häkchen), per Mülleimer-Symbol ausblenden und jederzeit wieder als ungelesen einblenden.'
        ]
    },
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
