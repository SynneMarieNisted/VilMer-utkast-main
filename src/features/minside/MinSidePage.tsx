import { useEffect, useState } from "react";
import { ActivitiesSection } from "./components/ActivitiesSection";
import { ProfileCard } from "./components/ProfileCard";
import { RequestsSection } from "./components/RequestsSection";
import { kommendeAktiviteter, profil } from "./model/mockData";
import { fetchForesporsler } from "./model/activityRequestsApi";
import type { Foresporsel } from "./model/types";

const MinSidePage = () => {
  const [foresporsler, setForesporsler] = useState<Foresporsel[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchForesporsler()
      .then((data) => setForesporsler(data))
      .finally(() => setIsLoading(false));
  }, []);

  const handleApprove = (id: number) => {
    setForesporsler((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status: "godtatt" } : request
      )
    );
  };

  const handleReject = (id: number) => {
    setForesporsler((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status: "avslått" } : request
      )
    );
  };

  return (
    <div className="page">
      <h1 className="page-title">Min side</h1>
      <ProfileCard profile={profil} />

      {isLoading ? (
        <p>Laster forespørsler…</p>
      ) : (
        <RequestsSection
          requests={foresporsler}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      <ActivitiesSection activities={kommendeAktiviteter} />
    </div>
  );
};

export default MinSidePage;
