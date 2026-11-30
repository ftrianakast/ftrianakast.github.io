// Content mirrored from the Cumbé website (cumbe-music.github.io).
export type Lang = 'es' | 'en' | 'de';

export const gigs = [
  {"id": "event5", "image": "cumbe-live-heinrich-boll-stiftung", "url": null, "es": {"name": "10 Años del Acuerdo de Paz en Colombia", "date": "5 de octubre, 2026", "location": "Heinrich-Böll-Stiftung · Berlín", "description": "CUMBÉ tocó en vivo en este panel sobre los 10 años del Acuerdo de Paz en Colombia, organizado por Heinrich-Böll-Stiftung"}, "en": {"name": "10 Years of the Peace Agreement in Colombia", "date": "October 5, 2026", "location": "Heinrich-Böll-Stiftung · Berlin", "description": "CUMBÉ performed live at this panel discussion on 10 years since Colombia's Peace Agreement, hosted by Heinrich-Böll-Stiftung"}, "de": {"name": "10 Jahre Friedensabkommen in Kolumbien", "date": "5. Oktober 2026", "location": "Heinrich-Böll-Stiftung · Berlin", "description": "CUMBÉ trat live bei dieser Podiumsdiskussion zu 10 Jahren Friedensabkommen in Kolumbien auf, veranstaltet von der Heinrich-Böll-Stiftung"}},
  {"id": "event4", "image": "fete-de-la-musique-2026", "url": null, "es": {"name": "Fête de la Musique Berlín", "date": "21 de junio, 2026", "location": "Casa de las Culturas Latinoamericana · Berlín", "description": "CUMBÉ tocó en Ritmos Latinos, un festival de música latina al aire libre organizado por la Casa de las Culturas Latinoamericana"}, "en": {"name": "Fête de la Musique Berlin", "date": "June 21, 2026", "location": "Casa de las Culturas Latinoamericana · Berlin", "description": "CUMBÉ performed at Ritmos Latinos, an open-air Latin music festival hosted by Casa de las Culturas Latinoamericana"}, "de": {"name": "Fête de la Musique Berlin", "date": "21. Juni 2026", "location": "Casa de las Culturas Latinoamericana · Berlin", "description": "CUMBÉ trat bei Ritmos Latinos auf, einem Open-Air-Lateinamerika-Musikfestival der Casa de las Culturas Latinoamericana"}},
  {"id": "event3", "image": "un-llamado-al-corazon", "url": "https://www.instagram.com/p/DV8HqGZjcFv/", "es": {"name": "Un Llamado al Corazón - Día Internacional del Agua", "date": "22 de marzo, 2026", "location": "Berlín Plänterwald · Spreepark Art Space", "description": "Celebración gratuita con música tradicional colombiana en vivo, práctica eco somática, canto al agua (cantoalagua) y limpieza energética junto al río Spree"}, "en": {"name": "A Call to the Heart - International Day of Water", "date": "March 22, 2026", "location": "Berlin Plänterwald · Spreepark Art Space", "description": "Free celebration with live traditional Colombian music, eco somatic practice, water chanting (cantoalagua), and energetic cleansing by the Spree River"}, "de": {"name": "Ein Ruf ans Herz - Internationaler Tag des Wassers", "date": "22. März 2026", "location": "Berlin Plänterwald · Spreepark Art Space", "description": "Kostenlose Feier mit traditioneller kolumbianischer Live-Musik, öko-somatischer Praxis, Wassergesang (cantoalagua) und energetischer Reinigung am Spreeufer"}},
  {"id": "event2", "image": "la-sur-real", "url": "https://lasurrealfilmfestival.com/la-sur-real-colombia/", "es": {"name": "Festival de Cine La Sur Real", "date": "Noviembre 18, 2025", "location": "Berlín", "description": "CUMBÉ abrió el festival de cine colombiano en Berlín"}, "en": {"name": "La Sur Real Film Festival", "date": "November 18, 2025", "location": "Berlin", "description": "CUMBÉ opened the Colombian film festival in Berlin"}, "de": {"name": "La Sur Real Filmfestival", "date": "18. November 2025", "location": "Berlin", "description": "CUMBÉ eröffnete das kolumbianische Filmfestival in Berlin"}},
  {"id": "event1", "image": "sweat", "url": "https://www.mahalla.berlin/event/sweat/", "es": {"name": "SWEAT", "date": "16-17 de agosto, 2025", "location": "MaHalla, Berlín", "description": "Ritual de música y danza en vivo por el espíritu del agua"}, "en": {"name": "SWEAT", "date": "August 16-17, 2025", "location": "MaHalla, Berlin", "description": "A Live Music Dance Ritual for the Spirit of Water"}, "de": {"name": "SWEAT", "date": "16.-17. August 2025", "location": "MaHalla, Berlin", "description": "Live-Musik-Tanz-Ritual für den Geist des Wassers"}},
];

export const ensemble: Record<Lang, { name: string; role: string }[]> = {
  "es": [
    {
      "name": "Gaita hembra",
      "role": "Lleva la melodía"
    },
    {
      "name": "Gaita macho + maraca",
      "role": "Responde y marca el pulso"
    },
    {
      "name": "Tambor alegre",
      "role": "Repica e improvisa"
    },
    {
      "name": "Llamador",
      "role": "Sostiene el tiempo"
    },
    {
      "name": "Tambora",
      "role": "Da la base grave"
    },
    {
      "name": "Voces",
      "role": "Cantan y responden"
    }
  ],
  "en": [
    {
      "name": "Gaita hembra",
      "role": "Carries the melody"
    },
    {
      "name": "Gaita macho + maraca",
      "role": "Answers and keeps the pulse"
    },
    {
      "name": "Tambor alegre",
      "role": "Improvises and drives"
    },
    {
      "name": "Llamador",
      "role": "Holds the time"
    },
    {
      "name": "Tambora",
      "role": "Lays the low groove"
    },
    {
      "name": "Voices",
      "role": "Call and response"
    }
  ],
  "de": [
    {
      "name": "Gaita hembra",
      "role": "Trägt die Melodie"
    },
    {
      "name": "Gaita macho + Maraca",
      "role": "Antwortet und hält den Puls"
    },
    {
      "name": "Tambor alegre",
      "role": "Improvisiert und treibt an"
    },
    {
      "name": "Llamador",
      "role": "Hält das Tempo"
    },
    {
      "name": "Tambora",
      "role": "Legt das tiefe Fundament"
    },
    {
      "name": "Stimmen",
      "role": "Ruf und Antwort"
    }
  ]
};

export const about: Record<Lang, { p1: string; p2: string }> = {
  "es": {
    "p1": "Un espacio de encuentro para preservar y difundir el sonido ancestral de las gaitas largas de los Montes de María.",
    "p2": "Gaita macho, gaita hembra, tambores y maracas en su formato tradicional campesino, con apertura a nuevos diálogos musicales."
  },
  "en": {
    "p1": "A gathering space to preserve and spread the ancestral sound of the long gaitas from Montes de María.",
    "p2": "Gaita macho, gaita hembra, drums and maracas in their traditional rural format, open to new musical dialogues."
  },
  "de": {
    "p1": "Ein Treffpunkt zur Bewahrung und Verbreitung des uralten Klangs der langen Gaitas aus Montes de María.",
    "p2": "Gaita macho, gaita hembra, Trommeln und Maracas im traditionellen ländlichen Format, offen für neue musikalische Dialoge."
  }
};
