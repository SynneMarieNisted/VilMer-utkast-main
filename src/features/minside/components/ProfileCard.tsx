import type { Profil } from "../model/types";

type ProfileCardProps = {
  profile: Profil;
};

export const ProfileCard = ({ profile }: ProfileCardProps) => (
  <section className="card profile-card">
    <h2 className="section-title">Min profil</h2>
    <div className="profile-name">{profile.navn}</div>
    <div className="profile-contact">
      <span>{profile.telefon}</span>
      <span>{profile.epost}</span>
    </div>
  </section>
);
