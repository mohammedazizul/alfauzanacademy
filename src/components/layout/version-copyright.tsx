import { CopyrightYear } from "@/components/layout/copyright-year";
import { siteConfig } from "@/lib/config";
import { appVersion } from "@/lib/app-meta";

export function VersionCopyright({ rights }: { rights?: string }) {
  return (
    <>
      {`v${appVersion} · © `}
      <CopyrightYear />
      {` ${siteConfig.name}${rights ? `. ${rights}` : "."}`}
    </>
  );
}
