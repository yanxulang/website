import { useEffect, useRef, useState } from "react";
import { languageDocsUrl } from "../lib";

type LabChapter = "glyph" | "facade" | "vm" | "async" | "sandbox";

const chapters: Array<{ id: LabChapter; num: string; title: string; line: string }> = [
  { id: "glyph", num: "01", title: "单字文法", line: "全半角随意写，yanxu 格一键归整" },
  { id: "facade", num: "02", title: "多文件门面", line: "公 引…取…，大工程拆清不胀文件" },
  { id: "vm", num: "03", title: "字节码 VM", line: "同一语义，最高实测提速 3.63×" },
  { id: "async", num: "04", title: "试救与并候", line: "纤程异步与错误踪迹，按序落定" },
  { id: "sandbox", num: "05", title: "默认零权限", line: "15 项宿主能力默认锁死，写明才放" }
];

const benchRows = [
  { name: "紧致循环", ratio: 3.63, interpMs: 100, vmMs: 28 },
  { name: "递归调用", ratio: 2.94, interpMs: 100, vmMs: 34 },
  { name: "方法派发", ratio: 2.47, interpMs: 100, vmMs: 40 },
  { name: "字典文字", ratio: 2.13, interpMs: 100, vmMs: 47 }
];

type FacadeNode = "order" | "check" | "billing" | "entry";
const facadeNodes: Record<
  FacadeNode,
  { file: string; role: string; code: string; stat: string }
> = {
  order: {
    file: "模型/订单.yx",
    role: "数据模型",
    code: "公 类 订单 则\n    公 域 编号：文；\n    公 域 金额：数；\n终",
    stat: "单一职责 · 仅导出领域类"
  },
  check: {
    file: "规则/校验.yx",
    role: "业务规则",
    code: "公 法 校验金额（值：数）：数 则\n    若 （值 小于 0） 则 抛 「金额非法」；终\n    归 值；\n终",
    stat: "无环依赖 · 可独立单测"
  },
  billing: {
    file: "服务/账单.yx",
    role: "领域服务",
    code: "引「../模型/订单.yx」取 订单；\n公 类 账单 则 … 终",
    stat: "扁平取名 · 告别长前缀"
  },
  entry: {
    file: "src/主.yx",
    role: "对外门面",
    code: "公 引「模型/订单.yx」取 订单；\n公 引「规则/校验.yx」取 校验金额；\n公 引「服务/账单.yx」取 账单；",
    stat: "yanxu-http：2,614 行 → 17 行"
  }
};

const asyncTimeline = [
  { step: "01", laneA: "入队", laneB: "入队", note: "并候（【甲，乙】）注册两个协作任务" },
  { step: "02", laneA: "执行 · 读配置", laneB: "就绪", note: "单线程先推进 甲，零数据竞争" },
  { step: "03", laneA: "候 · 让出", laneB: "执行 · 验摘要", note: "甲 遇 I/O 主动让出，乙 立即接管" },
  { step: "04", laneA: "恢复 · 完成", laneB: "完成", note: "按声明顺序汇聚 【结果甲，结果乙】" }
];

type PermKey = "file" | "net" | "proc" | "env";
const permDefs: Array<{ key: PermKey; label: string; toml: string; call: string }> = [
  { key: "file", label: "文件读取", toml: '文件 = ["数据/"]', call: '文件.读文字（「数据/配置.yj」）' },
  { key: "net", label: "外网请求", toml: '网络 = ["get.yanxu.dev"]', call: '网络.请求（「https://get.yanxu.dev」）' },
  { key: "proc", label: "子进程", toml: "进程 = true", call: '进程.执行（「yanxu」，【「--version」】）' },
  { key: "env", label: "环境变量", toml: '环境 = ["YANXU_ENV"]', call: '环境.取（「YANXU_ENV」）' }
];

export function LanguageLab() {
  const [chapter, setChapter] = useState<LabChapter>("glyph");
  const [formatted, setFormatted] = useState(true);
  const [activeNode, setActiveNode] = useState<FacadeNode>("entry");
  const [raceRun, setRaceRun] = useState(1);
  const [racing, setRacing] = useState(false);
  const [asyncStep, setAsyncStep] = useState(3);
  const [perms, setPerms] = useState<Record<PermKey, boolean>>({
    file: true,
    net: false,
    proc: false,
    env: false
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function startRace() {
    setRacing(false);
    window.requestAnimationFrame(() => {
      setRaceRun((n) => n + 1);
      setRacing(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setRacing(false), 1850);
    });
  }

  function runAsyncSequence() {
    setAsyncStep(0);
    [1, 2, 3].forEach((step, idx) => {
      window.setTimeout(() => setAsyncStep(step), (idx + 1) * 420);
    });
  }

  function selectChapter(id: LabChapter) {
    setChapter(id);
    if (id === "vm") startRace();
    if (id === "async") runAsyncSequence();
  }

  function togglePerm(key: PermKey) {
    setPerms((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const activeTomlLines = permDefs.filter((p) => perms[p.key]).map((p) => p.toml);

  return (
      <div className="shell">
        <div className="act-head">
          <div className="act-head-main">
            <span className="colophon-tag" aria-hidden="true">壹 · 工坊</span>
            <div>
              <h2 id="lab-title" className="act-title">字短，意明，界清。</h2>
              <p className="act-sub">点开左侧五项机制，直接在浏览器里试手感。</p>
            </div>
          </div>
          <a className="editorial-link" href={languageDocsUrl}>
            语言手册 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="lab-grid">
          <div className="lab-rail" role="tablist" aria-label="言序语言特性体验">
            {chapters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={chapter === item.id}
                className={`lab-rail-btn ${chapter === item.id ? "is-active" : ""}`}
                onClick={() => selectChapter(item.id)}
              >
                <span className="lab-rail-num">{item.num}</span>
                <span className="lab-rail-text">
                  <strong>{item.title}</strong>
                  <small>{item.line}</small>
                </span>
                <span className="lab-rail-bar" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="lab-stage" role="tabpanel">
            {chapter === "glyph" && (
              <div className="lab-panel lab-glyph-panel">
                <div className="lab-panel-bar">
                  <span>实时格式化体验</span>
                  <div className="seg-toggle" role="group" aria-label="切换格式前与格式后">
                    <button
                      type="button"
                      className={!formatted ? "is-active" : ""}
                      onClick={() => setFormatted(false)}
                    >
                      手写半角输入
                    </button>
                    <button
                      type="button"
                      className={formatted ? "is-active" : ""}
                      onClick={() => setFormatted(true)}
                    >
                      yanxu 格 规整
                    </button>
                  </div>
                </div>
                <pre className={`lab-code ${formatted ? "is-canonical" : "is-raw"}`}>
                  <code>
                    {formatted
                      ? `法 问候（名：文）：文 则\n    定 称呼 为 （「你好，」 加 名）；\n    归 称呼；\n终\n\n言 问候（「言序」）；`
                      : `法 问候(名:文):文 则\n  定 称呼 为 ("你好，" 加 名);\n  归 称呼;\n终\n言 问候("言序");`}
                  </code>
                </pre>
                <div className="lab-footnote">
                  <span>{formatted ? "✓ 全角中文标点 · 4 空格缩进 · 一致排版" : "敲代码不必切输入法，全半角都能直接解析"}</span>
                  <button type="button" className="inline-action" onClick={() => setFormatted((v) => !v)}>
                    {formatted ? "看原始手写" : "一键 yanxu 格 →"}
                  </button>
                </div>
              </div>
            )}

            {chapter === "facade" && (
              <div className="lab-panel lab-facade-panel">
                <div className="lab-panel-bar">
                  <span>点击模块节点查看重导出路径</span>
                  <span className="lab-badge">{facadeNodes[activeNode].stat}</span>
                </div>
                <div className="facade-diagram">
                  <div className="facade-leaves">
                    {(["order", "check", "billing"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={`facade-node ${activeNode === key ? "is-active" : ""}`}
                        onClick={() => setActiveNode(key)}
                      >
                        <small>{facadeNodes[key].role}</small>
                        <strong>{facadeNodes[key].file}</strong>
                      </button>
                    ))}
                  </div>
                  <div className="facade-flow" aria-hidden="true">
                    <svg className="facade-svg" viewBox="0 0 112 132" fill="none">
                      <path d="M0 22 H26 V66 H112" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M0 66 H112" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M0 110 H26 V66" stroke="currentColor" strokeWidth="1.4" />
                      <circle cx="108" cy="66" r="3" fill="currentColor" />
                    </svg>
                    <span className="facade-pill">公 引 … 取</span>
                  </div>
                  <button
                    type="button"
                    className={`facade-node facade-root ${activeNode === "entry" ? "is-active" : ""}`}
                    onClick={() => setActiveNode("entry")}
                  >
                    <small>{facadeNodes.entry.role}</small>
                    <strong>{facadeNodes.entry.file}</strong>
                  </button>
                </div>
                <pre className="lab-code is-canonical">
                  <code>{facadeNodes[activeNode].code}</code>
                </pre>
              </div>
            )}

            {chapter === "vm" && (
              <div className="lab-panel lab-vm-panel">
                <div className="lab-panel-bar">
                  <span>七轮基准中位数 · 树解释器 = 1.00×</span>
                  <button type="button" className="inline-action" onClick={startRace}>
                    {racing ? "竞速中…" : "重新竞速 ▶"}
                  </button>
                </div>
                <div className="race-board" key={raceRun}>
                  {benchRows.map((row) => (
                    <div className="race-row" key={row.name}>
                      <div className="race-meta">
                        <strong>{row.name}</strong>
                        <span className="race-ratio">{row.ratio.toFixed(2)}×</span>
                      </div>
                      <div className="race-lanes">
                        <div className="race-lane">
                          <small>VM</small>
                          <div className="race-track">
                            <span
                              className="race-bar is-vm"
                              style={{ animationDuration: `${Math.round(row.vmMs * 13)}ms` }}
                            />
                          </div>
                        </div>
                        <div className="race-lane">
                          <small>解释器</small>
                          <div className="race-track">
                            <span
                              className="race-bar is-interp"
                              style={{ animationDuration: `${Math.round(row.interpMs * 13)}ms` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="lab-footnote">
                  <span>零 JIT 依赖，与树解释器共享同一份兼容测试语料</span>
                  <span className="mono-dim">256 模块增量检查 0.118 s</span>
                </div>
              </div>
            )}

            {chapter === "async" && (
              <div className="lab-panel lab-async-panel">
                <div className="lab-panel-bar">
                  <span>纤程协作并发 · 确定性调度</span>
                  <button type="button" className="inline-action" onClick={runAsyncSequence}>
                    重播并候 ▶
                  </button>
                </div>
                <div className="timeline-steps">
                  {asyncTimeline.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      className={`timeline-row ${idx === asyncStep ? "is-current" : ""} ${idx < asyncStep ? "is-done" : ""}`}
                      onClick={() => setAsyncStep(idx)}
                    >
                      <span className="tl-step">{item.step}</span>
                      <span className="tl-lane">甲 · {item.laneA}</span>
                      <span className="tl-lane">乙 · {item.laneB}</span>
                      <span className="tl-note">{item.note}</span>
                    </button>
                  ))}
                </div>
                <div className="lab-footnote">
                  <span>1.5.0 LTS 纤程运行时在解释器与 VM 间保持一致调度顺序，无隐式竞态</span>
                  <span className="mono-dim">试 · 救 · 抛 · 并候</span>
                </div>
              </div>
            )}

            {chapter === "sandbox" && (
              <div className="lab-panel lab-sandbox-panel">
                <div className="lab-panel-bar">
                  <span>拨动权限开关，实时查看拦截结果</span>
                  <span className="lab-badge">{activeTomlLines.length} / 4 已授权</span>
                </div>
                <div className="sandbox-split">
                  <div className="sandbox-switches">
                    {permDefs.map((p) => {
                      const allowed = perms[p.key];
                      return (
                        <button
                          key={p.key}
                          type="button"
                          role="switch"
                          aria-checked={allowed}
                          className={`perm-switch ${allowed ? "is-on" : ""}`}
                          onClick={() => togglePerm(p.key)}
                        >
                          <span className="perm-switch-top">
                            <strong>{p.label}</strong>
                            <span className={`perm-state ${allowed ? "is-ok" : "is-deny"}`}>
                              {allowed ? "已放行" : "已拦截"}
                            </span>
                          </span>
                          <code>{p.call}</code>
                        </button>
                      );
                    })}
                  </div>
                  <div className="sandbox-toml">
                    <span className="toml-label">言序.toml</span>
                    <pre>
                      <code>
                        {`[权限]\n${activeTomlLines.length ? activeTomlLines.join("\n") : "# 默认零权限：全部宿主能力拒绝"}`}
                      </code>
                    </pre>
                    <div className="sandbox-trace">
                      <span className="toml-label">运行时裁决</span>
                      <ul>
                        {permDefs.map((p) => (
                          <li key={p.key} className={perms[p.key] ? "is-ok" : "is-deny"}>
                            <span>{p.label}</span>
                            <b>{perms[p.key] ? "✓ ALLOW" : "✕ YXE701 拒绝"}</b>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
