export type EcosystemCategory = "featured" | "all" | "web" | "data" | "core-libs" | "desktop";

export interface OfficialPackageCard {
  name: string;
  repo: string;
  version: string;
  category: Exclude<EcosystemCategory, "featured" | "all">;
  categoryLabel: string;
  description: string;
  native?: boolean;
  docsHref: string;
  installCmd: string;
}

export const ecosystemCategories: Array<{ id: EcosystemCategory; label: string; count: number }> = [
  { id: "featured", label: "精选", count: 10 },
  { id: "web", label: "Web 与网络", count: 6 },
  { id: "data", label: "数据与库", count: 6 },
  { id: "core-libs", label: "工程基础", count: 8 },
  { id: "desktop", label: "桌面界面", count: 4 },
  { id: "all", label: "全部", count: 24 }
];

export const officialPackages: OfficialPackageCard[] = [
  {
    name: "yanxu-web",
    repo: "yanxu-web",
    version: "1.2.0",
    category: "web",
    categoryLabel: "Web 框架",
    description: "路由、纤程并发、Keep-Alive、TLS 1.3 HTTPS 与 CSRF 防护",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/framework/",
    installCmd: 'yanbao add yanxu-web --official --version "^1.2"'
  },
  {
    name: "yanxu-http",
    repo: "yanxu-http",
    version: "1.2.0",
    category: "web",
    categoryLabel: "HTTP/1.1",
    description: "严格 HTTP/1.1 协议、持久连接与高吞吐解析",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/http/",
    installCmd: 'yanbao add yanxu-http --official --version "^1.2"'
  },
  {
    name: "言访",
    repo: "yanxu-request",
    version: "1.1.0",
    category: "web",
    categoryLabel: "HTTP 客户端",
    description: "超时、重试与观测内建的请求客户端",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/request/",
    installCmd: 'yanbao add 言访 --official --version "^1.1"'
  },
  {
    name: "言章",
    repo: "yanxu-markdown",
    version: "1.1.1",
    category: "web",
    categoryLabel: "Markdown",
    description: "安全 Markdown 渲染与目录提取",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/markdown/",
    installCmd: 'yanbao add 言章 --official --version "^1.1"'
  },
  {
    name: "言页",
    repo: "yanxu-html",
    version: "1.0.0",
    category: "web",
    categoryLabel: "HTML",
    description: "节点组合与自动上下文转义",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/html/",
    installCmd: 'yanbao add 言页 --official --version "^1.0"'
  },
  {
    name: "言签",
    repo: "yanxu-jwt",
    version: "1.0.0",
    category: "web",
    categoryLabel: "JWT 鉴权",
    description: "HS256 签发与恒时验签",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/jwt/",
    installCmd: 'yanbao add 言签 --official --version "^1.0"'
  },
  {
    name: "言据",
    repo: "yanju",
    version: "1.2.0",
    category: "data",
    categoryLabel: "数据格式",
    description: "中文数据交换格式 .yj，双向转 JSON",
    docsHref: "https://docs.yanxu.dev/ecosystem/yanju/",
    installCmd: 'yanbao add 言据 --official --version "^1.2"'
  },
  {
    name: "言库",
    repo: "yanxu-db",
    version: "1.1.0",
    category: "data",
    categoryLabel: "数据库协议",
    description: "统一连接池、事务与方言抽象",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/db/",
    installCmd: 'yanbao add 言库 --official --version "^1.1"'
  },
  {
    name: "言映",
    repo: "yanxu-orm",
    version: "1.1.0",
    category: "data",
    categoryLabel: "ORM",
    description: "模型关系、查询构建与工作单元",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/orm/",
    installCmd: 'yanbao add 言映 --official --version "^1.1"'
  },
  {
    name: "言舟",
    repo: "yanxu-sqlite",
    version: "1.1.0",
    category: "data",
    categoryLabel: "SQLite",
    native: true,
    description: "原生 SQLite 驱动 · 参数绑定与迁移",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/sqlite/",
    installCmd: 'yanbao add 言舟 --official --version "^1.1"'
  },
  {
    name: "言库象城",
    repo: "yanxu-postgres",
    version: "1.1.0",
    category: "data",
    categoryLabel: "PostgreSQL",
    native: true,
    description: "原生 PostgreSQL 驱动 · 事务与池化",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/postgres/",
    installCmd: 'yanbao add 言库象城 --official --version "^1.1"'
  },
  {
    name: "言库海豚",
    repo: "yanxu-mysql",
    version: "1.1.0",
    category: "data",
    categoryLabel: "MySQL",
    native: true,
    description: "原生 MySQL / MariaDB 驱动",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/mysql/",
    installCmd: 'yanbao add 言库海豚 --official --version "^1.1"'
  },
  {
    name: "言验",
    repo: "yanxu-validate",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "校验",
    description: "可组合字段校验与路径错误报告",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/validate/",
    installCmd: 'yanbao add 言验 --official --version "^1.1"'
  },
  {
    name: "言试",
    repo: "yanxu-test",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "测试",
    description: "断言、替身、虚拟时钟与快照夹具",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/test/",
    installCmd: 'yanbao add 言试 --official --version "^1.1"'
  },
  {
    name: "言令",
    repo: "yanxu-cli",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "命令行",
    description: "子命令解析、中文别名与帮助生成",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/cli/",
    installCmd: 'yanbao add 言令 --official --version "^1.1"'
  },
  {
    name: "言时",
    repo: "yanxu-datetime",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "时间",
    description: "日期计算、时区换算与格式化",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/datetime/",
    installCmd: 'yanbao add 言时 --official --version "^1.1"'
  },
  {
    name: "言录",
    repo: "yanxu-log",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "日志",
    description: "结构化日志、脱敏与按大小轮转",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/log/",
    installCmd: 'yanbao add 言录 --official --version "^1.1"'
  },
  {
    name: "言容",
    repo: "yanxu-collections",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "容器",
    description: "优先队列、LRU 缓存与双端队列",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/collections/",
    installCmd: 'yanbao add 言容 --official --version "^1.1"'
  },
  {
    name: "言韧",
    repo: "yanxu-retry",
    version: "1.0.0",
    category: "core-libs",
    categoryLabel: "重试",
    description: "指数退避、抖动与三态断路器",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/retry/",
    installCmd: 'yanbao add 言韧 --official --version "^1.0"'
  },
  {
    name: "言版",
    repo: "yanxu-semver",
    version: "1.0.0",
    category: "core-libs",
    categoryLabel: "版本",
    description: "SemVer 2.0 解析与范围匹配",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/semver/",
    installCmd: 'yanbao add 言版 --official --version "^1.0"'
  },
  {
    name: "yanxu-ui",
    repo: "yanxu-ui",
    version: "1.1.0",
    category: "desktop",
    categoryLabel: "跨端主力",
    description: "纯言序保留模式跨平台界面框架",
    docsHref: "https://docs.yanxu.dev/ecosystem/desktop/",
    installCmd: 'yanbao add yanxu-ui --official --version "^1.1"'
  },
  {
    name: "yanxu-platform",
    repo: "yanxu-platform",
    version: "1.0.0",
    category: "desktop",
    categoryLabel: "绘制原语",
    native: true,
    description: "窗口、输入、排版与 2D 绘制原语",
    docsHref: "https://docs.yanxu.dev/ecosystem/desktop/platform-architecture/",
    installCmd: 'yanbao add yanxu-platform --official --version "^1.0"'
  },
  {
    name: "yanxu-yanmai",
    repo: "yanxu-yanmai",
    version: "1.1.0",
    category: "desktop",
    categoryLabel: "macOS 原生",
    native: true,
    description: "声明式 SwiftUI / AppKit 原生应用",
    docsHref: "https://yanmai.yanxu.dev/",
    installCmd: 'yanbao add yanxu-yanmai --official --version "^1.1"'
  },
  {
    name: "yanxu-gui",
    repo: "yanxu-gui",
    version: "1.0.2",
    category: "desktop",
    categoryLabel: "快速原型",
    native: true,
    description: "即时模式轻量桌面工具包",
    docsHref: "https://docs.yanxu.dev/ecosystem/desktop/gui/",
    installCmd: 'yanbao add yanxu-gui --official --version "^1.0"'
  }
];

export const featuredPackageRepos = [
  "yanxu-web",
  "yanxu-http",
  "yanxu-request",
  "yanju",
  "yanxu-db",
  "yanxu-orm",
  "yanxu-sqlite",
  "yanxu-validate",
  "yanxu-test",
  "yanxu-log"
];
