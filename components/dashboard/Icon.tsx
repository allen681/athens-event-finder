import Image from "next/image";

const sizes = { calendar: 15, pin: 15, edit: 18, delete: 18, arrow: 18, search: 20, "brand-pin": 22, plus: 18 } as const;

export function Icon({ name }: { name: keyof typeof sizes }) {
  const size = sizes[name];
  return <Image className="icon" src={`/dashboard/assets/${name}.svg`} width={size} height={size} alt="" aria-hidden="true" />;
}
