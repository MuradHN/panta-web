import LOGO from '~/assets/logos/app-logo.svg'
import { MENUS } from '~/constants';
import { PentaButton } from '../button';
import { useLocation } from 'react-router';

const Header = () => {
  const location = useLocation()

  return <div className='bg-secondary px-10 py-5'>
    <div className='flex items-center justify-between'>
      <div className='flex items-center'>
        <img src={LOGO} alt="logo-app" className='mr-6' />
        {MENUS.map((menu) => (
          <div key={menu.id} className={`text-[14px] cursor-pointer font-medium uppercase px-4.5 py-2.5 h-[40px] ${location.pathname === menu.url ? 'text-primary bg-button rounded-[100px]' : 'text-text'}`}>
            {menu.title}
          </div>
        ))}
      </div>
      <div className='flex items-center gap-2'>
        <PentaButton variant="primary" className='text-[16px] font-black w-[114px]'>SIGN UP</PentaButton>
        <PentaButton variant="secondary" className='text-[16px] font-black w-[106px]'>LOG IN</PentaButton>
      </div>
    </div>
  </div>;
};

export { Header };