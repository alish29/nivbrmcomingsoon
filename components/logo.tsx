import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex flex-col items-center">
      <Image
        src="/niv-logo.png"
        alt="NIV BRM"
        width={90}
        height={50}
        priority
        className="h-auto w-auto object-contain"
      />
    </div>
  );
}