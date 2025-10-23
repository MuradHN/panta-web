import INSTALL_APP from '~/assets/images/install-app-img.svg'

const footerSections = [
  {
    title: 'ABOUT US',
    items: [
      'Careers',
      'Company Details',
      'Terms & Conditions',
      'Help Center',
      'Privacy Policy',
      'Affiliate',
    ],
  },
  {
    title: 'PRODUCTS',
    items: [
      'NFT Marketplace',
      'Slingshot',
      'Swaps',
      'NFT Launchpad',
      'Runes Platform',
      'Creator Dashboard',
    ],
  },
  {
    title: 'RESOURCES',
    items: [
      'Support',
      'API',
      'Feature Requests',
      'Trust & Safety',
      'Sitemap',
    ],
  },
]

function Footer() {
  return (
    <footer>
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-8">
        {footerSections.map(({ title, items }) => (
          <div key={title} className="flex flex-col min-w-[150px]">
            <h3 className="font-black italic text-white mb-3 text-[18px]">{title}</h3>
            <ul className="space-y-2 text-[14px]">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col min-w-[200px]">
          <h3 className="font-black italic text-white mb-3 text-[18px]">CONTACT US</h3>
          <ul className="space-y-2 text-[14px] mb-4">
            <li>support@tech.email</li>
            <li>affiliate@tech.com</li>
          </ul>
          <img
            width="151"
            height="44"
            className="cursor-pointer"
            alt="install-logo"
            src={INSTALL_APP}
          />
        </div>
      </div>
    </footer>
  )
}

export { Footer }
