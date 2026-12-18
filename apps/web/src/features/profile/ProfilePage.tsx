import { useEffect, useState } from 'react';
import backpack from '../../../../../assets/sprites/fresher-backpack.png';
import coin from '../../../../../assets/sprites/xp-coin.png';
import CampusBanner from '../../components/CampusBanner';
import type { UserRole } from '../../components/Navbar';
import RetroCard from '../../components/RetroCard';
import AvatarPicker from './AvatarPicker';
import { type AvatarId, getAvatarById, readStoredAvatarId, writeStoredAvatarId } from './avatars';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId>(() => readStoredAvatarId());
  const activeAvatar = getAvatarById(selectedAvatarId);

  useEffect(() => {
    writeStoredAvatarId(selectedAvatarId);
  }, [selectedAvatarId]);

  return (
    <section>
      <CampusBanner icon={backpack} title="Explorer Profile">
        Keep track of the places you discover and the food spots you want to revisit.
      </CampusBanner>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <p className="section-title mb-0 capitalize">{role}</p>
        <div
          className="inline-flex items-center gap-3 border-2 border-pixel bg-card px-3 py-2"
          aria-label={`Active avatar: ${activeAvatar.name}`}
        >
          <img
            src={activeAvatar.src}
            alt={activeAvatar.name}
            width={40}
            height={40}
            style={{ imageRendering: 'pixelated' }}
            className="sprite h-10 w-10"
          />
          <div>
            <p className="font-pixel text-[10px] text-gold-xp">ACTIVE AVATAR</p>
            <p className="text-xs font-semibold text-ink">{activeAvatar.name}</p>
          </div>
        </div>
      </div>

      <RetroCard className="flex flex-wrap items-center gap-5">
        <img className="sprite w-16" src={coin} alt="" />
        <div className="min-w-0 flex-1 basis-52">
          <h3 className="text-gold-xp">Quest XP</h3>
          <p className="mt-2 text-muted">Your first completed quest will show up here.</p>
        </div>
      </RetroCard>

      <AvatarPicker selectedId={selectedAvatarId} onSelect={setSelectedAvatarId} />
    </section>
  );
}
