import { useEffect, useState, type CSSProperties } from "react";
import { CopyButton } from "./CopyButton";
import homeExample from "../data/home-example.json";
import homeHighlighted from "../data/home-example.tokens.json";
import showcaseExamples from "../data/showcase-examples.json";
import showcaseHighlighted from "../data/showcase-examples.tokens.json";
import { version } from "../lib";

type Token = {
  content: string;
  light: string;
  dark: string;
  fontStyle: number;
};

type TokenStyle = CSSProperties & {
  "--syntax-light": string;
  "--syntax-dark": string;
};

type HighlightedDoc = {
  lines: Token[][];
};

type CompactToken = [string, string, number?];

type ShowcaseItem = {
  id: string;
  label: string;
  filename: string;
  source: string;
  output: string[];
  vmMs: string;
  interpMs: string;
  speedup: string;
  lines: Token[][];
};

const GLYPH_GLOSSARY: Record<string, string> = {
  类: "类 · 声明面向对象类型，支持单继承与方法覆写",
  承: "承 · 指定父类，子类初始化自动衔接父构造",
  公: "公 · 公开成员或跨文件重导出门面，默认私有",
  引: "引 · 导入标准模块、依赖包或同工程 .yx 文件",
  取: "取 · 扁平提取指定成员，配合「公」聚合门面",
  为: "为 · 绑定名称或为导入成员起别名",
  域: "域 · 声明类实例字段与静态类型标注",
  法: "法 · 定义函数或类方法",
  定: "定 · 声明不可变绑定",
  置: "置 · 更新字段或可变绑定",
  此: "此 · 当前对象实例引用",
  父: "父 · 调用父类构造或父类方法",
  归: "归 · 返回函数计算结果",
  言: "言 · 输出到标准输出",
  若: "若 · 条件分支，配合早退触发联合/可空收窄",
  试: "试 · 开启结构化错误捕获块",
  救: "救 · 捕获结构化错误对象与源码踪迹",
  抛: "抛 · 抛出带诊断信息的错误",
  异: "异 · 声明单线程协作异步函数，返回 任务<T>",
  并候: "并候 · 并发等待任务列表并按确定顺序收集结果",
  逐: "逐 · 遍历列表、范围或迭代器",
  终: "终 · 结束代码块，无需花括号配对噪音"
};

const timingById: Record<string, { vmMs: string; interpMs: string; speedup: string }> = {
  oop: { vmMs: "0.7 ms", interpMs: "1.8 ms", speedup: "2.47×" },
  facade: { vmMs: "0.9 ms", interpMs: "2.3 ms", speedup: "2.55×" },
  errors: { vmMs: "0.6 ms", interpMs: "1.4 ms", speedup: "2.13×" },
  tasks: { vmMs: "1.1 ms", interpMs: "3.2 ms", speedup: "2.94×" }
};

const showcaseMap = showcaseHighlighted as unknown as Record<string, CompactToken[][]>;

const tabs: ShowcaseItem[] = [
  {
    id: "oop",
    label: "类与继承",
    filename: homeExample.filename,
    source: homeExample.source,
    output: homeExample.output,
    ...timingById.oop,
    lines: (homeHighlighted as HighlightedDoc).lines
  },
  ...showcaseExamples.map((item) => ({
    id: item.id,
    label: item.label,
    filename: item.filename,
    source: item.source,
    output: item.output,
    ...(timingById[item.id] ?? timingById.oop),
    lines: showcaseMap[item.id].map((line) =>
      line.map(([content, dark, fontStyle = 0]) => ({
        content,
        light: dark,
        dark,
        fontStyle
      }))
    )
  }))
];

function extractGlyph(raw: string): string | null {
  const trimmed = raw.trim();
  if (GLYPH_GLOSSARY[trimmed]) return trimmed;
  return null;
}

export function YanxuCode() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [engine, setEngine] = useState<"vm" | "interp">("vm");
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [inspectedGlyph, setInspectedGlyph] = useState<string>("类");

  const active = tabs[activeIndex];

  useEffect(() => {
    const firstMatch = active.source.match(/公|引|取|类|异|试|法/);
    if (firstMatch && GLYPH_GLOSSARY[firstMatch[0]]) {
      setInspectedGlyph(firstMatch[0]);
    }
  }, [active]);

  function triggerRun() {
    setRunning(true);
    setRunCount((n) => n + 1);
    window.setTimeout(() => setRunning(false), engine === "vm" ? 280 : 540);
  }

  function selectTab(idx: number) {
    setActiveIndex(idx);
    setRunning(true);
    setRunCount((n) => n + 1);
    window.setTimeout(() => setRunning(false), 240);
  }

  return (
    <figure className={`code-stage ${running ? "is-running" : ""}`}>
      <div className="code-stage-tabs" role="tablist" aria-label="言序示例代码切换">
        {tabs.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            aria-controls="yanxu-workbench-panel"
            className={`code-stage-tab ${activeIndex === idx ? "is-active" : ""}`}
            onClick={() => selectTab(idx)}
          >
            <span className="code-tab-idx">{String(idx + 1).padStart(2, "0")}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <figcaption className="code-stage-chrome">
        <span className="code-stage-file">{active.filename}</span>
        <div className="code-stage-controls">
          <div className="engine-pill" role="group" aria-label="执行引擎切换">
            <button
              type="button"
              className={engine === "vm" ? "is-active" : ""}
              onClick={() => setEngine("vm")}
            >
              VM {active.speedup}
            </button>
            <button
              type="button"
              className={engine === "interp" ? "is-active" : ""}
              onClick={() => setEngine("interp")}
            >
              解释器
            </button>
          </div>
          <button
            type="button"
            className="code-run-btn"
            onClick={triggerRun}
            aria-label={`运行 ${active.filename}`}
          >
            <span aria-hidden="true">▶</span> 运行
          </button>
          <CopyButton compact value={active.source} label={`复制 ${active.filename} 源码`} />
        </div>
      </figcaption>

      <div id="yanxu-workbench-panel" role="tabpanel" className="code-stage-body">
        <pre className="code-stage-pre" tabIndex={0} aria-label={`言序示例代码：${active.filename}`}>
          <code>
            {active.lines.map((line, lineIndex) => (
              <span className="code-line" key={lineIndex}>
                <span className="code-ln" aria-hidden="true">
                  {String(lineIndex + 1).padStart(2, " ")}
                </span>
                <span className="code-line-body">
                  {line.map((token, tokenIndex) => {
                    const glyph = extractGlyph(token.content);
                    const isPicked = glyph !== null && glyph === inspectedGlyph;
                    return (
                      <span
                        className={`syntax-token ${glyph ? "is-glyph" : ""} ${isPicked ? "is-picked" : ""}`}
                        key={tokenIndex}
                        onMouseEnter={glyph ? () => setInspectedGlyph(glyph) : undefined}
                        onClick={glyph ? () => setInspectedGlyph(glyph) : undefined}
                        style={
                          {
                            "--syntax-light": token.light,
                            "--syntax-dark": token.dark,
                            fontStyle:
                              token.fontStyle === 1
                                ? "italic"
                                : token.fontStyle === 2
                                  ? "oblique"
                                  : undefined
                          } as TokenStyle
                        }
                      >
                        {token.content}
                      </span>
                    );
                  })}
                  {"\n"}
                </span>
              </span>
            ))}
          </code>
        </pre>

        <div className="glyph-lens" aria-live="polite">
          <span className="glyph-seal">{inspectedGlyph}</span>
          <p>{GLYPH_GLOSSARY[inspectedGlyph] ?? "悬停或点击高亮中文关键字，查看语义"}</p>
        </div>

        <div className="code-stage-output" aria-label="运行输出">
          <div className="code-out-meta">
            <span className={`code-out-pulse ${running ? "is-busy" : ""}`} aria-hidden="true" />
            <strong>{running ? "执行中…" : "stdout"}</strong>
            <span className="code-out-stat" key={`${active.id}-${engine}-${runCount}`}>
              {engine === "vm" ? `yanxu 字节 ${version} · ${active.vmMs}` : `yanxu ${version} · ${active.interpMs}`}
            </span>
            <span className="code-out-ok">退出 0</span>
          </div>
          <pre className="code-out-body" key={`out-${active.id}-${runCount}`}>
            {active.output.join("\n")}
          </pre>
        </div>
      </div>
    </figure>
  );
}
