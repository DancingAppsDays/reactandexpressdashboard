import Image from "next/image";
import ServiceStatus from "./ServiceStatus";

export default function Home() {
  return (
    <main>
      <ServiceStatus />
    </main>
  );
}