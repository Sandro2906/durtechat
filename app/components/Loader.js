import Image from "next/image";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999] animate-fadeOut">
      <Image
        src="/image/logo.png"
        alt="Durtech Logo"
        width={280}
        height={100}
        className="animate-zoomIn"
      />
    </div>
  );
}