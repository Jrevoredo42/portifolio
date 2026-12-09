import { CertificadosClient } from "@/components/pages/CertificadosClient";
import { getCertificates, getSiteAssets } from "@/lib/portfolio-data";

export default async function CertificadosPage() {
  const [certificates, siteAssets] = await Promise.all([
    getCertificates(),
    getSiteAssets(),
  ]);

  return (
    <CertificadosClient
      initialCertificates={certificates}
      frontendCoverUrl={siteAssets.cert_cover_frontend}
      backendCoverUrl={siteAssets.cert_cover_backend}
    />
  );
}
