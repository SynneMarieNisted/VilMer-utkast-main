import type { Aktivitet } from "../model/types";
import { ActivityCard } from "./ActivityCard";

type ActivitiesSectionProps = {
  activities: Aktivitet[];
};

export const ActivitiesSection = ({ activities }: ActivitiesSectionProps) => (
  <section className="stack">
    <h2 className="section-title">Kommende aktiviteter</h2>
    <div className="grid">
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  </section>
);
