<p align="center">
  <img src="assets/logo.png" alt="coderelay" width="120" />
</p>

<h1 align="center">coderelay</h1>

<p align="center">
  在一个桌面工作区里使用 Claude Code、Codex、Pi 和 OMP。<br>
  发送前预览由谁执行，完成后查看代码改动，下一轮可以换一个 Agent 接着做。
</p>

<p align="center">
  <a href="https://github.com/GeWu-academy/coderelay/releases">下载安装</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#路由模式">路由模式</a> ·
  <a href="#项目配置">项目配置</a> ·
  <a href="#本地开发">本地开发</a>
</p>

<p align="center">
  <img src="assets/desktop-routing-bbeff9f8.png" alt="桌面端提交任务后，coderelay 从四个本机 Agent 中选择一个执行。图中选中的是 Codex。" width="860" />
</p>

## 快速开始

1. 从 [GitHub Releases](https://github.com/GeWu-academy/coderelay/releases) 下载适合系统的安装包。macOS 选择 DMG，Windows 选择 NSIS 安装包。
2. 在本机安装并登录至少一个编码 Agent。确认能在终端直接启动对应命令，再打开 CodeRelay。

   | Agent | 用于检测安装的命令 |
   | --- | --- |
   | Claude Code | `claude --version` |
   | Codex | `codex --version` |
   | Pi | `pi --version` |
   | OMP | `omp --version` |

3. 点击 **选择工作区**，打开项目根目录。应用会扫描可用的 Agent 和模型。
4. 在输入框选择本地路由，输入下面的任务。发送前检查路由预览和权限等级。如果所选 Agent 支持只读权限，首次体验可选择只读。

   > 请阅读这个项目的 README 和构建配置，列出启动项目和运行测试的命令，并标注每条命令的出处。不要修改文件。

5. 在对话中查看实时输出。任务完成后，可以在同一会话追问，也可以切换 Agent 继续。

## 在同一会话里接力

例如，定位一个偶发失败的测试时，可以把调查和修复分成两轮。

- **第一轮**，选择 Claude Code，输入「分析这个测试偶发失败的原因，给出复现步骤和相关文件，先不要改代码。」
- **第二轮**，留在原会话，切换到 Codex，输入「按上面的步骤复现问题，做最小修复，再运行相关测试，列出实际执行的命令和结果。」

切换 Agent 时，coderelay 会把历史上下文提供给接手的 Agent。打开 **源码** 查看 Git 差异，核对修改是否符合预期。下次打开项目时，从 **会话** 找到这次对话即可继续。

## 路由模式

在输入框的路由菜单中选择模式。只安装了一个 Agent 时，可以直接手动选择它。

| 模式 | 如何选择执行者 | 适用场景 |
| --- | --- | --- |
| 本地 `local` | 在本机根据项目规则、模型能力和成本等信息选择候选项 | 希望同类任务按固定规则分配 |
| 手动 `manual` | 由你指定 Agent 和模型 | 已确定执行者，或想让另一个 Agent 复核 |
| 智能 `jev` | 将任务描述和候选信息发送到 TypeSafe，由远程服务选择 | 任务难以用关键词归类 |

使用 Jev 前，在侧栏 **密钥** 中填写并保存 TypeSafe API Key。密钥保存在本机 SQLite 中，可在同一页面清除。

> 本地路由只表示选择执行者的过程在本机完成。执行任务时，所选 Agent 仍可能访问远程模型服务。切换 Agent 前，请确认历史对话适合交给新的服务处理。

## 桌面工作区

| 侧栏入口 | 可以做什么 |
| --- | --- |
| 工作区 | 切换项目，预览路由，选择模型和权限等级，查看输出或取消任务 |
| 文件 | 浏览项目目录，查看任务涉及的文件 |
| 源码 | 查看 Git 工作区状态和文件差异 |
| 会话 | 按工作区查找历史对话，继续上次的任务 |
| 统计 | 按 Agent 或模型查看使用情况，了解每日对话活跃度 |
| 密钥 | 保存或清除 TypeSafe API Key |
| 设置 | 查看配置，调整主题、背景图和透明度 |

## 项目配置

首次使用可以沿用默认配置。需要让团队按相同规则分配任务时，在项目根目录创建 `.coderelay/config.yaml`。

例如，团队已安装 Codex 和 Claude Code，希望把包含「架构评审」的请求交给 Claude Code，其余任务由本地评分选择，可以使用以下配置。

```yaml
version: 1
defaultAgent: codex
agents:
  codex:
    enabled: true
  claude:
    enabled: true
routing:
  mode: local
  strategy: hybrid
  rules:
    - name: 架构评审
      priority: 10
      when:
        keywords: ["架构评审"]
      use:
        agent: claude
```

重新打开工作区，选择本地模式，输入「请做一次架构评审，重点检查模块依赖」。发送前查看预览，确认是否选中了 Claude Code。

**配置查找顺序**

从工作区目录逐级向上查找，在每一级依次检查以下文件，找到第一份就停止。

1. `.coderelay/config.yaml`
2. `.coderelay/config.yml`
3. `coderelay.config.yaml`
4. `coderelay.config.yml`

如果没有找到项目配置，再查找全局配置，默认位于 `~/.coderelay/config.yaml` 或 `~/.coderelay/config.yml`。字段定义和校验逻辑见 [Rust 配置模块](crates/coderelay-core/src/config.rs)。

## 常见问题

**终端能启动 Agent，桌面端却找不到？**

先确认上表中的版本命令能正常输出。桌面应用和终端可能使用不同的 PATH。可以在项目配置中将对应的 `agents.<id>.command` 设为可执行文件的绝对路径，然后重新打开工作区。机器专属路径建议放在个人配置中。

**为什么选中了预期的 Agent，任务仍然失败？**

版本检测只确认程序可启动。请在同一项目目录中直接打开该 Agent，检查登录状态和模型访问权限。如果任务需要修改文件，再核对输入框中的权限等级。

**为什么规则没有命中？**

确认当前使用本地模式，检查工作区和实际加载的配置文件。先用包含完整关键词的短任务测试预览，再逐项加入其他匹配条件。

## 本地开发

准备好 Git、Bun、Rust 和系统所需的 [Tauri 2 构建依赖](https://v2.tauri.app/start/prerequisites/)。Rust 工具链版本由 [rust-toolchain.toml](rust-toolchain.toml) 指定。

```bash
git clone https://github.com/GeWu-academy/coderelay.git
cd coderelay
bun install
bun run dev
```

| 目录 | 职责 |
| --- | --- |
| [apps/desktop/src](apps/desktop/src) | React 界面、工作区状态和对话交互 |
| [apps/desktop/src-tauri](apps/desktop/src-tauri) | Tauri 后端、桌面命令和系统集成 |
| [crates/coderelay-core](crates/coderelay-core) | Agent 探测、路由、进程执行和 SQLite 会话存储 |
| [crates/coderelay-protocol](crates/coderelay-protocol) | 事件和消息协议 |

```bash
bun run desktop:typecheck   # 检查桌面端类型
bun test                    # 运行前端和脚本测试
cargo test --workspace      # 运行 Rust 测试
bun run desktop:build       # 构建桌面应用
```

## 开源协议

[MIT License](LICENSE)
