import { useState, type MouseEvent } from "react";
import { CopyButton } from "./CopyButton";
import {
  toolingDocsUrl,
  version,
  vscodeRepository,
  vscodeVersion,
  yanbaoRepository,
  yanbaoVersion
} from "../lib";

const tools = [
  {
    layer: "L0 · 核心",
    name: `yanxu ${version}`,
    line: "解释 · VM · 查 · 格 · 试 · 文 · LSP/DAP",
    href: toolingDocsUrl
  },
  {
    layer: "L1 · 包管理",
    name: `yanbao ${yanbaoVersion}`,
    line: "纯言序编写 · --official 直装 · -j 波次 · 审计",
    href: yanbaoRepository
  },
  {
    layer: "L1 · 编辑器",
    name: `VS Code ${vscodeVersion}`,
    line: "上下文「取」高亮 · 跨文件重构 · VM 调试",
    href: vscodeRepository
  }
];

const workflows = [
  {
    id: "init",
    label: "新建项目",
    cmd: "yanbao init 墨坊 --name 墨坊",
    out: ["✓ 已创建言序项目：墨坊（格式 2 清单）", "  入口：src/主.yx · 权限：默认零授权"]
  },
  {
    id: "add",
    label: "官方装包",
    cmd: 'yanbao add 言验 --official --version "^1.1"',
    out: ["↓ get.yanxu.dev/packages/v1/言验/index.json", "✓ 已锁定 言验 1.1.0（SHA-256 校验通过）"]
  },
  {
    id: "check",
    label: "增量检查",
    cmd: "yanxu check --json src/主.yx",
    out: ["✓ 增量类型摘要命中（0.118 s / 256 模块基准）", "  0 错误 · 0 警告 · 5 条默认 Lint 通过"]
  },
  {
    id: "workspace",
    label: "并发波次",
    cmd: "yanbao check --workspace -j 4 --keep-going",
    out: ["▸ 波次 1/2：核心模型、协议层（并发 4）", "✓ 全部成员检查通过 · 事务干净"]
  },
  {
    id: "doc",
    label: "生成文档",
    cmd: "yanxu 文 src/主.yx docs/API.md",
    out: ["▸ 穿透门面重导出：提取公开类、方法与注释", "✓ 输出 docs/API.md（module-api-v2 契约）"]
  },
  {
    id: "audit",
    label: "安全审计",
    cmd: "yanbao audit --deny-level medium",
    out: ["▸ 核查来源、锁图、撤回标记与许可清单（12 项）", "✓ 依赖审计通过 · 0 风险发现"]
  }
];

export function ToolchainStudio() {
  const [activeIdx, setActiveIdx] = useState(1);
  const active = workflows[activeIdx];

  function onSlabMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
      <div className="shell">
        <div className="act-head act-head-dark">
          <div className="act-head-main">
            <span className="colophon-tag is-dark" aria-hidden="true">贰 · 器用</span>
            <div>
              <h2 id="tooling-title" className="act-title">一套内核，写查装调。</h2>
              <p className="act-sub">编译器、包管理与编辑器共用同一份协议，不养漂移的第二套解析器。</p>
            </div>
          </div>
          <a className="editorial-link is-dark" href={toolingDocsUrl}>
            工具链文档 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="slab-grid">
          {tools.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              className="tool-slab"
              onMouseMove={onSlabMove}
            >
              <div className="slab-top">
                <span className="slab-layer">{tool.layer}</span>
                <span className="slab-arrow" aria-hidden="true">↗</span>
              </div>
              <h3>{tool.name}</h3>
              <p>{tool.line}</p>
            </a>
          ))}
        </div>

        <div className="cli-deck">
          <div className="cli-chips" role="tablist" aria-label="常用命令演示">
            {workflows.map((wf, idx) => (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`cli-chip ${activeIdx === idx ? "is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span>{String(idx + 1).padStart(2, "0")}</span>
                {wf.label}
              </button>
            ))}
          </div>

          <div className="cli-screen" role="tabpanel" key={active.id}>
            <div className="cli-cmd-bar">
              <span className="cli-prompt" aria-hidden="true">$</span>
              <code>{active.cmd}</code>
              <CopyButton compact value={active.cmd} label={`复制“${active.label}”命令`} />
            </div>
            <div className="cli-output">
              {active.out.map((line) => (
                <div key={line} className={line.startsWith("✓") ? "is-ok" : ""}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
}
