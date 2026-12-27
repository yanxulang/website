export const repository = "https://github.com/YanXuLang/yanxu";
export const hubRepository = "https://github.com/YanXuLang/yanxu";
export const vscodeRepository = "https://github.com/YanXuLang/vscode-extension";
export const vscodeMarketplaceUrl =
  "https://marketplace.visualstudio.com/items?itemName=yanxulang.yanxu-language";
export const yanbaoRepository = "https://github.com/YanXuLang/yanbao";
export const yanjuRepository = "https://github.com/YanXuLang/yanju";
export const guiRepository = "https://github.com/YanXuLang/yanxu-gui";
export const platformRepository = "https://github.com/YanXuLang/yanxu-platform";
export const uiRepository = "https://github.com/YanXuLang/yanxu-ui";
export const registryUrl = "https://get.yanxu.dev/packages/";
export const registryCatalogUrl = "https://get.yanxu.dev/packages/v1/catalog.json";
export const registryCommunityIndexUrl =
  "https://get.yanxu.dev/packages/v1/community-index.json";
export const docsUrl = "https://docs.yanxu.dev/";
export const gettingStartedUrl = `${docsUrl}getting-started/`;
export const languageDocsUrl = `${docsUrl}language/`;
export const toolingDocsUrl = `${docsUrl}tooling/`;
export const ecosystemDocsUrl = `${docsUrl}ecosystem/`;
export const v2DocsUrl = `${docsUrl}language/v2-evolution/`;
export const v2MigrationUrl = `${docsUrl}reference/migrations/2.0.0-beta.1/`;
export const guiDocsUrl = `${docsUrl}gui/`;
export const version = "1.5.0";
export const vscodeVersion = "2.0.0";
export const yanbaoVersion = "1.1.0";
// GitHub Release 工作流会为当前稳定版本生成六个平台资产及校验文件。
export const binaryDownloadsReady = true;
export const releaseTag = `v${version}`;
export const releaseUrl = `${repository}/releases`;
export const releaseDownloadUrl = `${repository}/releases/download/${releaseTag}`;
export const sourceArchiveUrl = binaryDownloadsReady
  ? `${repository}/archive/refs/tags/${releaseTag}.tar.gz`
  : `${repository}/archive/refs/heads/main.tar.gz`;
export const base = import.meta.env.BASE_URL;

export function sitePath(path = "") {
  return `${base}${path}`.replace(/([^:]\/)\/+/g, "$1");
}

export const unixInstall = "curl -fsSL https://get.yanxu.dev | sh";
export const windowsInstall = "irm https://get.yanxu.dev/windows | iex";
export const yanbaoUnixInstall = "curl -fsSL https://get.yanxu.dev/yanbao | sh";
export const yanbaoWindowsInstall = "irm https://get.yanxu.dev/yanbao/windows | iex";
