import React from 'react';
import EARN_ICON from '~/assets/icons/earn-icon.svg';
import RANK_ICON from '~/assets/icons/rank-icon.svg';
import VIDEO_ICON from '~/assets/icons/video-icon.svg';
import HORSE_ICON from '~/assets/icons/horse-icon.svg';
import CASINO_ICON from '~/assets/icons/casino-icon.svg';
import FLY_ICON from '~/assets/icons/fly-icon.svg';

type Props = {};

const actions = [
  {
    id: 1,
    title: 'free to earn',
    icon: EARN_ICON,
  },
  {
    id: 2,
    title: 'Ranking',
    icon: RANK_ICON,
  },
    {
    id: 3,
    title: 'VIdeo-NFT',
    icon: VIDEO_ICON,
  },
    {
    id: 4,
    title: 'How to buy',
    icon: HORSE_ICON,
  },
    {
    id: 5,
    title: 'New NFTS',
    icon: CASINO_ICON,
  },
    {
    id: 6,
    title: 'Roadmaps',
    icon: FLY_ICON,
  },
]

const Actions = (props : Props) => {
  return <div className='max-w-[1128px] h-[121px] mx-auto py-6 flex justify-between'>
    {actions.map((act) => (
      <div key={act.id}>
        <div className='flex justify-center'>
          <img src={act.icon} alt={`icon-act-${act.id}`} />
        </div>
        <div className='uppercase text-text text-[14px] mt-3'>{act.title}</div>
      </div>
    ))}
  </div>;
};

export { Actions };