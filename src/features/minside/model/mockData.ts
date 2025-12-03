import type { Profil, Foresporsel, Aktivitet } from "./types"

export const profil: Profil = {
  id: 1,
  navn: "Synne Marie",
  telefon: "47711639",
  epost: "smmn23@gmail.com",
}

export const startForesporsler: Foresporsel[] = [
  {
    id: 1,
    tittel: "Gåtur med beboer",
    sted: "Sykehjem A",
    dato: "12.12.2025",
    tid: "10:00",
    beskrivelse: "Vil gå tur med beboer",
    status: "venter",
  },
  {
    id: 2,
    tittel: "Spille spill",
    sted: "Sykehjem B",
    dato: "15.12.2025",
    tid: "10:00",
    beskrivelse: "Vil spille spill med beboer",
    status: "venter",
  },
]

export const kommendeAktiviteter: Aktivitet[] = [
  {
    id: 1,
    tittel: "Julekonsert",
    sted: "Sykehjem A",
    dato: "20.12.2025",
    tid: "10:00",
    beskrivelse: "Høre på julekonsert med beboer",
    status: "venter",
  },
  {
    id: 2,
    tittel: "Kaffestund",
    sted: "Sykehjem B",
    dato: "05.01.2026",
    tid: "10:00",
    beskrivelse: "Kaffe og kaker med beboer",
    status: "venter",
  },
]
