import type { Metadata } from "next";
import "./page-home.css";
import HomeV2 from "./HomeV2";

export const metadata: Metadata = {
  title: "Mass Finishing and Deburring Machines in Thane | 3R Massfin",
  description:
    "Deburring, polishing, washing and drying machines made in Thane. Send sample parts for a free trial.",
};

export default function Page() {
  return <HomeV2 />;
}
