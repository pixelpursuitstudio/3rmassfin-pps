import type { Metadata } from "next";
import "./page-home-v1.css";
import HomeV1 from "./HomeV1";

export const metadata: Metadata = {
  title: "3R Massfin home page, version 1",
  description:
    "Deburring, polishing, washing and drying machines made in Thane. Send sample parts for a free trial.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HomeV1 />;
}
