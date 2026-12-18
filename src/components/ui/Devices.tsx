import Image from "next/image";

/** Laptop dibujada en CSS: la captura es la pantalla. */
export function Laptop({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="relative">
      <div className="device-shadow rounded-t-[10px] border border-white/10 bg-[#1b1c20] p-[2.2%] pb-[3%]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-black">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        </div>
      </div>
      <div className="relative -mx-[6%] h-[10px] rounded-b-[10px] bg-gradient-to-b from-[#c9cace] to-[#8d8f95] sm:h-[14px]">
        <span className="absolute left-1/2 top-0 h-[4px] w-[16%] -translate-x-1/2 rounded-b-[6px] bg-[#7b7d83]" />
      </div>
    </div>
  );
}

/** Celular dibujado en CSS. */
export function Phone({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`device-shadow rounded-[22px] border border-white/15 bg-[#111214] p-[5px] ${className}`}>
      <div className="relative aspect-[9/17] overflow-hidden rounded-[17px] bg-black">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span className="absolute left-1/2 top-[7px] h-[5px] w-[30%] -translate-x-1/2 rounded-full bg-black/80" />
      </div>
    </div>
  );
}
