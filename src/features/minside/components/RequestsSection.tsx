import type { Foresporsel } from "../model/types";
import { RequestCard } from "./RequestCard";

type RequestsSectionProps = {
  requests: Foresporsel[];
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
};

export const RequestsSection = ({
  requests,
  onApprove,
  onReject,
}: RequestsSectionProps) => (
  <section className="stack">
    <h2 className="section-title">Mine forespørsler</h2>
    <div className="grid">
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  </section>
);
