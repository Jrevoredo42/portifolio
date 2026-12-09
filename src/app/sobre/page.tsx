import { SobreClient } from "@/components/pages/SobreClient";
import { getSiteAssets } from "@/lib/portfolio-data";

export default async function SobrePage() {
  const siteAssets = await getSiteAssets();

  return (
    <SobreClient
      portraitUrl={siteAssets.sobre_portrait ?? ""}
      musicUrl={siteAssets.sobre_music ?? ""}
    />
  );
}
