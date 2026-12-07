import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "";
const isUserOrOrgSite = repositoryName.toLowerCase().endsWith(".github.io");
const basePath = isGitHubPages && repositoryName && !isUserOrOrgSite
  ? `/${repositoryName}`
  : "";

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: "export",
      trailingSlash: true,
      basePath,
      images: { unoptimized: true },
      poweredByHeader: false,
    }
  : {
      poweredByHeader: false,
    };

export default nextConfig;
