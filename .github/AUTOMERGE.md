# PR 自动合并

目标为 `main` 的非草稿 PR 添加 `automerge` 标签后，工作流开启 GitHub 原生自动合并。GitHub 等待必需 CI 检查及已有审核要求通过，再以 squash 方式合并。移除标签或转为草稿会关闭待执行的自动合并。未添加标签的 PR 不会自动合并。

## 启用前的仓库配置

以下配置必须先完成，尤其是必需检查：`--auto` 只等待仓库规则要求的检查，不会自动等待所有 CI。

1. 在 Settings → General → Pull Requests 开启 **Allow auto-merge** 和 **Allow squash merging**。
2. 为 `main` 配置分支保护，要求通过 PR 合并，启用 **Require status checks to pass before merging** 和 **Require branches to be up to date before merging**，添加现有 CI 的全部检查：
   - `Rust Core`
   - `Desktop`

   保留已有审核要求；自动合并账号不得绕过这些规则。检查名称来自 `.github/workflows/ci.yml`，修改 CI job 名称时需同步仓库规则。若检查未出现在选择列表中，先运行一次 CI。
3. 在 Settings → Secrets and variables → Actions 添加 `AUTOMERGE_TOKEN`：使用专用账号的 fine-grained PAT，仅授权本仓库，授予 **Contents: Read and write**、**Pull requests: Read and write**；若需合并修改 `.github/workflows/` 的 PR，还需 **Workflows: Read and write**。账号需有仓库写权限，并完成组织要求的 token 审批。
4. 创建 `automerge` 标签。工作流进入默认分支且上述设置完成后，为需要自动合并的 PR 添加该标签；已经有标签的 PR 可移除后重新添加。

## 合并后 CD

保留现有工作流：合并产生的 `main` push 触发 `Desktop Build`；涉及 `package.json` 时同时触发 `Release`，沿用现有版本判断、构建和发布逻辑。并非每次合并都会发布新版本。

使用专用 PAT 是为了让合并产生的 push 正常触发 CD。[GitHub 默认的 GITHUB_TOKEN 所产生的事件通常不会触发新的工作流](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)，因此不能用它替代这里的 `AUTOMERGE_TOKEN`。

自动合并工作流使用 `pull_request_target`，只通过 GitHub API 读取 PR 信息和设置自动合并，不检出或执行 PR 代码；实际 CI 仍由现有 `pull_request` 工作流运行。

## 验证

用目标为 `main` 的测试 PR 验证：无标签时不自动合并；添加标签后等待全部必需检查；检查失败时保持未合并；移除标签后取消自动合并；重新添加标签并使检查通过后合并，确认 `main` 上的 `Desktop Build` 被触发。草稿 PR 添加标签应保持未合并，转为 ready 后再启用。
