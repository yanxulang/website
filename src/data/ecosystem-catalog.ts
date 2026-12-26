export type EcosystemCategory = "all" | "web" | "data" | "core-libs" | "desktop";

export interface OfficialPackageCard {
  name: string;
  repo: string;
  version: string;
  category: Exclude<EcosystemCategory, "all">;
  categoryLabel: string;
  description: string;
  native?: boolean;
  docsHref: string;
  installCmd: string;
}

export const ecosystemCategories: Array<{ id: EcosystemCategory; label: string; count: number }> = [
  { id: "all", label: "精选全景", count: 12 },
  { id: "web", label: "Web 与网络", count: 6 },
  { id: "data", label: "数据与存储", count: 6 },
  { id: "core-libs", label: "基础工程库", count: 8 },
  { id: "desktop", label: "应用与界面", count: 4 }
];

export const officialPackages: OfficialPackageCard[] = [
  {
    name: "yanxu-web",
    repo: "yanxu-web",
    version: "1.1.0",
    category: "web",
    categoryLabel: "Web 框架",
    description: "言枢：内建言标模板、路由、中间件与 CSRF 防护的言序 Web 应用框架。",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/framework/",
    installCmd: 'yanbao add yanxu-web --official --version "^1.1"'
  },
  {
    name: "yanxu-http",
    repo: "yanxu-http",
    version: "1.1.0",
    category: "web",
    categoryLabel: "HTTP/1.1",
    description: "严格 HTTP/1.1 请求响应、持久连接与协议升级基础库（13 模块多文件架构）。",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/http/",
    installCmd: 'yanbao add yanxu-http --official --version "^1.1"'
  },
  {
    name: "言访",
    repo: "yanxu-request",
    version: "1.1.0",
    category: "web",
    categoryLabel: "HTTP 客户端",
    description: "现代 HTTP 客户端与结构化请求库，内置超时、重试与日志观测。",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/request/",
    installCmd: 'yanbao add 言访 --official --version "^1.1"'
  },
  {
    name: "言章",
    repo: "yanxu-markdown",
    version: "1.1.0",
    category: "web",
    categoryLabel: "Markdown",
    description: "安全 Markdown 解析、HTML 渲染与目录生成库，默认转义不安全标签。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/markdown/",
    installCmd: 'yanbao add 言章 --official --version "^1.1"'
  },
  {
    name: "言页",
    repo: "yanxu-html",
    version: "1.0.0",
    category: "web",
    categoryLabel: "安全 HTML",
    description: "结构化 HTML 节点、组件组合与自动上下文转义渲染基础库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/web/html/",
    installCmd: 'yanbao add 言页 --official --version "^1.0"'
  },
  {
    name: "言签",
    repo: "yanxu-jwt",
    version: "1.0.0",
    category: "web",
    categoryLabel: "认证鉴权",
    description: "HS256 JWT 签发、恒时验签与标准声明窗口校验库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/jwt/",
    installCmd: 'yanbao add 言签 --official --version "^1.0"'
  },
  {
    name: "言据",
    repo: "yanju",
    version: "1.2.0",
    category: "data",
    categoryLabel: "数据格式",
    description: "面向中文文本的结构化数据交换格式（.yj），支持双向 JSON 转换与校验。",
    docsHref: "https://docs.yanxu.dev/ecosystem/yanju/",
    installCmd: 'yanbao add 言据 --official --version "^1.2"'
  },
  {
    name: "言库",
    repo: "yanxu-db",
    version: "1.1.0",
    category: "data",
    categoryLabel: "数据库协议",
    description: "统一数据库连接、事务、结果集、连接池与方言抽象层。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/db/",
    installCmd: 'yanbao add 言库 --official --version "^1.1"'
  },
  {
    name: "言映",
    repo: "yanxu-orm",
    version: "1.1.0",
    category: "data",
    categoryLabel: "ORM 映射",
    description: "模型关系、查询构建、脏追踪、迁移与工作单元 ORM（16 模块）。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/orm/",
    installCmd: 'yanbao add 言映 --official --version "^1.1"'
  },
  {
    name: "言舟",
    repo: "yanxu-sqlite",
    version: "1.1.0",
    category: "data",
    categoryLabel: "SQLite 驱动",
    native: true,
    description: "六目标原生 SQLite 驱动，提供安全参数绑定、事务批处理与模式迁移。",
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
    description: "六目标原生 PostgreSQL 驱动，对接言库连接池与事务边界。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/postgres/",
    installCmd: 'yanbao add 言库象城 --official --version "^1.1"'
  },
  {
    name: "言库海豚",
    repo: "yanxu-mysql",
    version: "1.1.0",
    category: "data",
    categoryLabel: "MySQL 驱动",
    native: true,
    description: "六目标原生 MySQL / MariaDB 驱动，提供类型安全绑定与迁移支持。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/mysql/",
    installCmd: 'yanbao add 言库海豚 --official --version "^1.1"'
  },
  {
    name: "言验",
    repo: "yanxu-validate",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "数据校验",
    description: "可组合数据验证、类型转换与结构化路径问题报告库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/validate/",
    installCmd: 'yanbao add 言验 --official --version "^1.1"'
  },
  {
    name: "言试",
    repo: "yanxu-test",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "测试工具",
    description: "现代断言、测试替身、虚拟时钟、快照与 HTTP/数据库测试夹具。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/test/",
    installCmd: 'yanbao add 言试 --official --version "^1.1"'
  },
  {
    name: "言令",
    repo: "yanxu-cli",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "命令行解析",
    description: "声明式命令行参数、子命令、帮助生成与中文别名解析库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/cli/",
    installCmd: 'yanbao add 言令 --official --version "^1.1"'
  },
  {
    name: "言时",
    repo: "yanxu-datetime",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "日期时间",
    description: "现代、可测试的日期时间、时区换算与格式化库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/datetime/",
    installCmd: 'yanbao add 言时 --official --version "^1.1"'
  },
  {
    name: "言录",
    repo: "yanxu-log",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "结构化日志",
    description: "六级结构化日志、言据格式输出、敏感字段脱敏与按大小文件轮转。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/log/",
    installCmd: 'yanbao add 言录 --official --version "^1.1"'
  },
  {
    name: "言容",
    repo: "yanxu-collections",
    version: "1.1.0",
    category: "core-libs",
    categoryLabel: "容器算法",
    description: "优先队列、LRU 缓存、双端队列与集合算法库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/collections/",
    installCmd: 'yanbao add 言容 --official --version "^1.1"'
  },
  {
    name: "言韧",
    repo: "yanxu-retry",
    version: "1.0.0",
    category: "core-libs",
    categoryLabel: "容错重试",
    description: "指数退避重试、抖动策略与三态断路器库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/retry/",
    installCmd: 'yanbao add 言韧 --official --version "^1.0"'
  },
  {
    name: "言版",
    repo: "yanxu-semver",
    version: "1.0.0",
    category: "core-libs",
    categoryLabel: "语义化版本",
    description: "SemVer 2.0.0 严格解析、比较与版本范围匹配库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/libraries/semver/",
    installCmd: 'yanbao add 言版 --official --version "^1.0"'
  },
  {
    name: "yanxu-ui",
    repo: "yanxu-ui",
    version: "1.1.0",
    category: "desktop",
    categoryLabel: "跨端主力路线",
    description: "纯言序实现的跨平台保留模式界面框架（33 模块），构建于原生绘制原语之上。",
    docsHref: "https://docs.yanxu.dev/ecosystem/desktop/",
    installCmd: 'yanbao add yanxu-ui --official --version "^1.1"'
  },
  {
    name: "yanxu-platform",
    repo: "yanxu-platform",
    version: "1.0.0",
    category: "desktop",
    categoryLabel: "原生平台原语",
    native: true,
    description: "冻结 ABI v2 的跨平台窗口、输入、文本排版与 2D 绘制原语库。",
    docsHref: "https://docs.yanxu.dev/ecosystem/desktop/platform-architecture/",
    installCmd: 'yanbao add yanxu-platform --official --version "^1.0"'
  },
  {
    name: "yanxu-yanmai",
    repo: "yanxu-yanmai",
    version: "1.1.0",
    category: "desktop",
    categoryLabel: "macOS 原生路线",
    native: true,
    description: "言麦：以声明式言序语法构建原生 SwiftUI 与 AppKit 桌面应用。",
    docsHref: "https://yanmai.yanxu.dev/",
    installCmd: 'yanbao add yanxu-yanmai --official --version "^1.1"'
  },
  {
    name: "yanxu-gui",
    repo: "yanxu-gui",
    version: "1.0.2",
    category: "desktop",
    categoryLabel: "稳定维护路线",
    native: true,
    description: "基于即时模式后端的六目标桌面应用包，适合轻量工具与快速原型。",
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
  "yanxu-cli",
  "yanxu-datetime",
  "yanxu-log"
];
