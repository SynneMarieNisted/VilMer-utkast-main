import type { Aktivitet } from "../model/types";

type ActivityCardProps = {
  activity: Aktivitet;
};

const statusLabel: Record<Aktivitet["status"], string> = {
  venter: "Venter på svar",
  godtatt: "Godtatt",
  avslått: "Avslått",
};

export const ActivityCard = ({ activity }: ActivityCardProps) => (
  <article className="card activity-card">
    <header className="card-header">
      <h3 className="card-title">{activity.tittel}</h3>
      <span className={`status status-${activity.status}`}>
        {statusLabel[activity.status]}
      </span>
    </header>

    <div className="card-meta">
      <span>{activity.sted}</span>
      <span>
        {activity.dato} kl. {activity.tid}
      </span>
    </div>

    <p className="card-body">{activity.beskrivelse}</p>
  </article>
);
