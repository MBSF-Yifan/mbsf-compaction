/**
 * 仅用于公开版 self-contained runner bin 的构建期 alias（见 tsdown.config.ts）。
 *
 * 0.3.0 起 `foldSurface` 迁到 `@deepseek-ai/dsh-session-store`；但 runner bin 是
 * 自包含打包（external: []，不依赖宿主运行时包），而公开版构建 node_modules
 * 是 0.2.2 一代（没有新包及其依赖图）。打包时把这个名字 alias 到这里——用
 * 已经内联进 bin 的 dsh-session（0.2.2）的 foldSurface 实现。
 *
 * 只影响 runner bin；宿主半的 compaction / status bundle 仍把该名字留作
 * external，由宿主 0.3.0 自己的 dsh-session-store 解析。
 */
export { foldSurface } from '@deepseek-ai/dsh-session';
