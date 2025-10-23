import { Actions } from "~/components/actions";
import { Banner } from "~/components/banner";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { NftCollections } from "~/components/nft-collections";
import { NftDrops } from "~/components/nft-drops";

export function Welcome() {
  return (
    <main>
      <Header />
      <Banner />
      <div className="bg-banner">
        <Actions />
      </div>
      <div className="bg-secondary">
        <div className='max-w-[1128px] mx-auto py-20 flex flex-col gap-20'>
          <NftCollections />
          <NftDrops />
        </div>
      </div>
      <div className="bg-secondary border-t border-button">
        <div className='max-w-[1128px] mx-auto py-10 text-text'>
          <Footer />
        </div>
      </div>
    </main>
  );
}
