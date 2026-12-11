---
published: false
---

# Projects folder

Project pages for this portfolio live in this folder. Each Markdown file becomes a project page; project images are stored in `assets/images/`. Keep the front matter at the top of each project page and use a unique permalink.

## Push the torque-wrench project branch to GitHub

These commands run in **Terminal on your Mac** (or the VS Code integrated terminal), from the local portfolio repository. They do not run on the GitHub website.

1. Install [GitHub CLI](https://cli.github.com/) if it is not already installed. With Homebrew, run `brew install gh`.
2. Sign Git and GitHub CLI in to the GitHub account that has write access to this repository:

   ```sh
   gh auth login
   ```

   Select **GitHub.com**, **HTTPS**, and browser sign-in. When asked whether to authenticate Git with your GitHub credentials, select **Yes**. Do not paste a password or token into chat.

3. In Terminal, enter the local portfolio repository. In this Codex workspace, the clone is at:

   ```sh
   cd "/Users/romanbicknell/Documents/Codex/2026-12-09/complete-5-1-1-1-and/portfolio-local"
   ```

4. Push the branch containing the torque-wrench project page and images:

   ```sh
   git push -u origin codex/torque-wrench-project
   ```

This uploads the branch; it does not merge into `main`. To include it in the published portfolio, open the repository on GitHub and create a pull request from `codex/torque-wrench-project` into `main`. Review the changes before merging.
