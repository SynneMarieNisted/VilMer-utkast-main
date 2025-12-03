export type Status = "venter" | "godtatt" | "avslått";

export type Foresporsel = {
  id: number;
  tittel: string;
  sted: string;
  dato: string;
  tid: string;
  beskrivelse: string;
  status: Status;
};

export type Aktivitet = {
  id: number;
  tittel: string;
  sted: string;
  dato: string;
  tid: string;
  beskrivelse: string;
  status: Status;
};

export type Profil = {
  id: number;
  navn: string;
  epost: string;
  telefon: string;
};
