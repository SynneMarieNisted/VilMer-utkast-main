import type { Foresporsel, Status } from "./types"

// 1️⃣ Base-URL til API-et
// Be Daniel om korrekt dev-URL og legg den i .env-fila som VITE_API_BASE_URL
// Eksempel .env.local:
//   VITE_API_BASE_URL=https://opplevelser-api-dev.vilmer.no
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

if (!API_BASE_URL) {
  console.warn(
    "[activityRequestsApi] VITE_API_BASE_URL er ikke satt. Be Daniel hjelpe deg å sette den i .env.local"
  )
}

// 2️⃣ Hjelpefunksjon for å hente auth-token
// Her må du og Daniel bli enige om hvordan dere får tak i token.
// Midlertidig kan denne bare returnere undefined, og Daniel fyller inn senere.
function getAuthToken(): string | undefined {
  // TODO: Be Daniel fylle inn:
  // - hente token fra lokal storage
  // - eller fra en auth-context
  // Eksempel:
  // return localStorage.getItem("accessToken") ?? undefined
  return undefined
}

// 3️⃣ Typen vi forventer fra API-et (DTO = Data Transfer Object)
// Dette MÅ tilpasses til det dere faktisk får fra backend.
// Be Daniel åpne API-dokumentet og/eller prøve et kall i f.eks. Postman.
type ActivityRequestDto = {
  id: number
  title: string          // f.eks. "Gåtur med beboer"
  locationName: string   // f.eks. "Sykehjem A"
  startTime: string      // ISO-dato, f.eks. "2025-12-12T10:00:00"
  description: string
  status: string         // f.eks. "Pending" | "Accepted" | "Rejected"
  // legg til flere felter her om nødvendig
}

// 4️⃣ Mappe API-data om til ditt Foresporsel-format
function mapStatus(apiStatus: string): Status {
  // TODO: Tilpass til faktiske verdier backend bruker.
  // Eksempellogikk:
  switch (apiStatus) {
    case "Accepted":
    case "GODTATT":
      return "godtatt"
    case "Rejected":
    case "AVSLÅTT":
      return "avslått"
    default:
      return "venter"
  }
}

function mapDtoToForesporsel(dto: ActivityRequestDto): Foresporsel {
  const match = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(dto.startTime)
  let dato: string
  let tid: string

  if (match) {
    const [, year, month, day, hour, minute] = match
    dato = `${day}.${month}.${year}`
    tid = `${hour}:${minute}`
  } else {
    const dateObj = new Date(dto.startTime)
    dato = dateObj.toLocaleDateString("nb-NO")
    tid = dateObj.toLocaleTimeString("nb-NO", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return {
    id: dto.id,
    tittel: dto.title,
    sted: dto.locationName,
    dato,
    tid,
    beskrivelse: dto.description,
    status: mapStatus(dto.status),
  }
}

// 5️⃣ Selve fetch-funksjonen du bruker i MinSidePage
export async function fetchForesporsler(): Promise<Foresporsel[]> {
  // Midlertidig guard: hvis vi ikke har base-URL, kast en tydelig feil
  if (!API_BASE_URL) {
    throw new Error(
      "VITE_API_BASE_URL er ikke satt. Legg til i .env.local og restart dev-serveren."
    )
  }

  const token = getAuthToken()

  // TODO: Fyll inn riktig path her sammen med Daniel
  const url = `${API_BASE_URL}/activity-requests` // f.eks. /activity-requests/mine

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  if (!res.ok) {
    // Her kan du evt. logge mer detaljert senere
    throw new Error(`Kunne ikke hente forespørsler (status ${res.status})`)
  }

  const data = (await res.json()) as ActivityRequestDto[] // eller { items: ActivityRequestDto[] } osv.

  // TODO: hvis svaret pakkes inn i et objekt, tilpass her:
  // f.eks. return data.items.map(mapDtoToForesporsel)
  return data.map(mapDtoToForesporsel)
}
