import { useState, type CSSProperties } from "react";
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
  tag: string;
  filename: string;
  caption: string;
  source: string;
  output: string[];
  lines: Token[][];
};

const showcaseMap = showcaseHighlighted as unknown as Record<string, CompactToken[][]>;

const tabs: ShowcaseItem[] = [
  {
    id: "oop",
    label: "对象与继承",
    tag: "核心语法",
    filename: homeExample.filename,
    caption: "类继承、成员可见性与父构造调用以清晰中文表达，静态类型检查与运行时一致。",
    source: homeExample.source,
    output: homeExample.output,
    lines: (homeHighlighted as HighlightedDoc).lines
  },
  ...showcaseExamples.map((item) => ({
    ...item,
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

export function YanxuCode() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = tabs[activeIndex];

  return (
    <figure className="code-workbench">
      <div className="code-tabs" role="tablist" aria-label="言序代码示例切换">
        {tabs.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            aria-controls="yanxu-workbench-panel"
            className={`code-tab ${activeIndex === idx ? "is-active" : ""}`}
            onClick={() => setActiveIndex(idx)}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <figcaption className="code-window-bar">
        <span className="code-window-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-window-file">{active.filename}</span>
        <span className="code-window-tag">{active.tag}</span>
        <CopyButton compact value={active.source} label={`复制 ${active.filename} 源码`} />
      </figcaption>
      <div id="yanxu-workbench-panel" role="tabpanel">
        <pre className="code-window-source" tabIndex={0} aria-label={`言序示例代码：${active.filename}`}>
          <code>
            {active.lines.map((line, lineIndex) => (
              <span className="code-line" key={lineIndex}>
                <span className="code-ln" aria-hidden="true">
                  {String(lineIndex + 1).padStart(2, " ")}
                </span>
                <span className="code-line-body">
                  {line.map((token, tokenIndex) => (
                    <span
                      className="syntax-token"
                      key={tokenIndex}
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
                  ))}
                  {"\n"}
                </span>
              </span>
            ))}
          </code>
        </pre>
        <div className="code-window-output" aria-label="运行输出">
          <div className="code-output-head">
            <span className="code-output-dot" aria-hidden="true" />
            <strong>输出</strong>
            <span className="code-output-runtime">yanxu {version}</span>
          </div>
          <pre className="code-output-body">{active.output.join("\n")}</pre>
        </div>
        <p className="code-window-caption">{active.caption}</p>
      </div>
    </figure>
  );
}
