import { useState } from "react";
import BANNER_DROP_1 from "~/assets/banners/nft-drops-banner.svg";
import IMG7 from "~/assets/images/img7-img.svg";
import IMG8 from "~/assets/images/img8-img.svg";
import LEFT_ICON from "~/assets/icons/left-icon.svg";
import RIGHT_ICON from "~/assets/icons/right-icon.svg";

const dropsCalendar = [BANNER_DROP_1, BANNER_DROP_1];
const others = [
  {
    title: 'Hot NFT',
    img: IMG7,
  },
  {
    title: 'Promotion',
    img: IMG8,
  }
]

function NftDrops() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (dir: "left" | "right") => {
    setCurrentIndex((prev) => {
      if (dir === "left") return prev === 0 ? dropsCalendar.length - 1 : prev - 1;
      return prev === dropsCalendar.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section className="flex justify-between items-end gap-8">
      <div className="flex flex-col items-center">
        <div className="flex justify-between items-center w-full mb-3">
          <div className="text-primary text-[32px] font-black uppercase text-lg">
            NFT Drops Calendar
          </div>
          <div className="flex gap-2">
            <button onClick={() => handleScroll("left")}>
              <img
                src={LEFT_ICON}
                alt="left"
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
            </button>
            <button onClick={() => handleScroll("right")}>
              <img
                src={RIGHT_ICON}
                alt="right"
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
            </button>
          </div>
        </div>
        <div className="relative w-[600px] h-[240px] rounded-xl overflow-hidden">
          {dropsCalendar.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`drop-banner-${index}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between gap-8">
        {others.map((other) => (
          <div key={other.title} className="flex flex-col gap-3">
            <h2 className="text-primary text-[32px] font-black uppercase text-lg">
              {other.title}
            </h2>
            <img
              src={other.img}
              alt="hot-nft"
              className="rounded-xl w-[240px] h-[240px] object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export { NftDrops };
