import { useState } from "react";
import { CopyButton } from "./CopyButton";
import {
  ecosystemCategories,
  featuredPackageRepos,
  officialPackages,
  type EcosystemCategory
} from "../data/ecosystem-catalog";
import { ecosystemDocsUrl, registryUrl, yanbaoVersion } from "../lib";

export function EcosystemLedger() {
  const [category, setCategory] = useState<EcosystemCategory>("featured");
  const [query, setQuery] = useState("");
  const [selectedRepo, setSelectedRepo] = useState("yanxu-web");

  const normalized = query.trim().toLowerCase();
  const visible = officialPackages.filter((pkg) => {
    const matchesSearch =
      !normalized ||
      pkg.name.toLowerCase().includes(normalized) ||
      pkg.repo.toLowerCase().includes(normalized) ||
      pkg.categoryLabel.toLowerCase().includes(normalized) ||
      pkg.description.toLowerCase().includes(normalized);
    if (!matchesSearch) return false;
    if (normalized) return true;
    if (category === "all") return true;
    if (category === "featured") return featuredPackageRepos.includes(pkg.repo);
    return pkg.category === category;
  });

  const activePkg =
    visible.find((pkg) => pkg.repo === selectedRepo) ??
    visible[0] ??
    officialPackages[0];

  return (
      <div className="shell">
        <div className="act-head">
          <div className="act-head-main">
            <span className="colophon-tag" aria-hidden="true">叁 · 生态</span>
            <div>
              <h2 id="ecosystem-title" className="act-title">二十四库，拿来即用。</h2>
              <p className="act-sub">官方库固定提交确定性打包、校验 SHA-256；言包 {yanbaoVersion} 同步支持 GitHub 社区包发现与一键发布。</p>
            </div>
          </div>
          <div className="act-head-links">
            <a className="editorial-link" href={registryUrl}>
              打开注册表 <span aria-hidden="true">↗</span>
            </a>
            <a className="editorial-link" href={ecosystemDocsUrl}>
              生态文档 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="ledger-controls">
          <div className="ledger-tabs" role="tablist" aria-label="生态分类筛选">
            {ecosystemCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={!normalized && category === cat.id}
                className={`ledger-tab ${!normalized && category === cat.id ? "is-active" : ""}`}
                onClick={() => {
                  setQuery("");
                  setCategory(cat.id);
                }}
              >
                {cat.label}
                <span>{cat.count}</span>
              </button>
            ))}
          </div>
          <label className="ledger-search">
            <span className="sr-only">筛选 24 个官方生态包</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜包名或用途（SQL、HTTP…）"
            />
          </label>
        </div>

        <div className="ledger-install-dock" aria-live="polite">
          <div className="dock-left">
            <span className="dock-label">已选 · {activePkg.name}</span>
            <code>{activePkg.installCmd}</code>
          </div>
          <div className="dock-actions">
            <CopyButton compact value={activePkg.installCmd} label={`复制 ${activePkg.name} 安装命令`} />
            <a className="dock-doc-link" href={activePkg.docsHref}>
              文档 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="ledger-empty">没有匹配「{query}」的官方包，换个关键词试试。</p>
        ) : (
          <ul className="ledger-list" aria-label="官方生态包名录">
            {visible.map((pkg) => {
              const isSelected = pkg.repo === activePkg.repo;
              return (
                <li
                  key={pkg.repo}
                  className={`ledger-row ${isSelected ? "is-selected" : ""}`}
                  onClick={() => setSelectedRepo(pkg.repo)}
                >
                  <div className="ledger-col-name">
                    <span className="ledger-cat">{pkg.categoryLabel}</span>
                    <strong>{pkg.name}</strong>
                    {pkg.name !== pkg.repo ? <span className="ledger-repo">{pkg.repo}</span> : null}
                  </div>
                  <p className="ledger-col-desc">{pkg.description}</p>
                  <div className="ledger-col-meta">
                    <span className="ledger-ver">v{pkg.version}</span>
                    {pkg.native ? <span className="ledger-abi">ABI v2</span> : null}
                    <a
                      className="ledger-go"
                      href={pkg.docsHref}
                      onClick={(e) => e.stopPropagation()}
                    >
                      文档 ↗
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
  );
}
