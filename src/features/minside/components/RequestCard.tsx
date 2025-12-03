// RequestCard.tsx
import type { Foresporsel } from "../model/types";

type RequestCardProps = {
  request: Foresporsel;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
};

const statusLabel: Record<Foresporsel["status"], string> = {
  venter: "Venter på svar",
  godtatt: "Godtatt",
  avslått: "Avslått",
};

export const RequestCard = ({ request, onApprove, onReject }: RequestCardProps) => (
  <article className="card request-card">
    <header className="card-header">
      <h3 className="card-title">{request.tittel}</h3>
      <span className={`status status-${request.status}`}>
        {statusLabel[request.status]}
      </span>
    </header>

    <div className="card-meta">
      <span>{request.sted}</span>
      <span>
        {request.dato} kl. {request.tid}
      </span>
    </div>

    <p className="card-body">{request.beskrivelse}</p>

    <div className="card-actions">
      <button className="secondary" onClick={() => onReject(request.id)}>
        Avslå
      </button>
      <button className="primary" onClick={() => onApprove(request.id)}>
        Godta
      </button>
    </div>
  </article>
);
