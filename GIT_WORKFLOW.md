# CivilLens Git Workflow Guide

## Overview
This guide outlines the proper Git workflow for the CivilLens project using GitHub Pull Requests for code review before merging.

## Repository
**URL:** `https://github.com/geetikavasistha-01/CivilLens.git`

---

## Step-by-Step Workflow

### 1. Clone the Repository

```bash
# Clone the repository to your local machine
git clone https://github.com/geetikavasistha-01/CivilLens.git

# Navigate into the project directory
cd CivilLens

# Verify the remote is configured
git remote -v
# Should show:
# origin  https://github.com/geetikavasistha-01/CivilLens.git (fetch)
# origin  https://github.com/geetikavasistha-01/CivilLens.git (push)
```

### 2. Create a New Feature Branch

```bash
# Ensure you're on the main branch and it's up to date
git checkout main
git pull origin main

# Create and switch to a new feature branch
# Naming convention: feature/<descriptive-name>
git checkout -b feature/dashboard-charts

# Alternative: bugfix/<name> for bug fixes
git checkout -b bugfix/alignment-issue
```

### 3. Make Code Changes

Work on your changes in the feature branch. For CivilLens, typical changes might include:

- Frontend components in `src/components/`
- Pages in `src/pages/`
- Backend routes in `server/routes/`
- Services in `server/services/`
- Styling in `src/index.css` or component files

### 4. Commit Changes with Proper Messages

```bash
# Check which files have been modified
git status

# Stage specific files (recommended)
git add src/pages/Dashboard.jsx

# Or stage all changes
git add .

# Commit with a descriptive message following conventions
git commit -m "feat: add click-to-expand for chart visualizations

- Added onClick handlers to all 6 chart components
- Implemented ChartDetailModal with text summaries
- Fixed dashboard alignment issues
- Removed hardcoded ml-64 margin"
```

#### Commit Message Conventions

**Format:** `<type>: <subject>`

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat: add user authentication` |
| `fix` | Bug fix | `fix: resolve sidebar alignment` |
| `docs` | Documentation | `docs: update README` |
| `style` | Formatting | `style: fix indentation` |
| `refactor` | Code restructuring | `refactor: simplify API calls` |
| `test` | Adding tests | `test: add unit tests for auth` |
| `chore` | Maintenance | `chore: update dependencies` |

**Subject Line Rules:**
- Use present tense ("add" not "added")
- Don't capitalize first letter
- No period at the end
- Keep under 50 characters
- Be descriptive but concise

### 5. Push the Branch to GitHub

```bash
# Push your feature branch to GitHub
# First time push (sets upstream tracking)
git push -u origin feature/dashboard-charts

# Subsequent pushes (after the first)
git push
```

### 6. Create a Pull Request

1. Go to GitHub repository: `https://github.com/geetikavasistha-01/CivilLens`
2. Click **"Compare & pull request"** button (appears after pushing)
3. Or navigate to **Pull Requests** tab → **New Pull Request**
4. Select your branch: `feature/dashboard-charts`
5. Target branch: `main`
6. Fill in the PR template:

```markdown
## Description
Added click-to-expand functionality for all chart visualizations in the dashboard.

## Changes Made
- [x] Added click handlers to Budget, Distribution, Timeline, Metrics, Word Frequency, and Trends charts
- [x] Created ChartDetailModal component with detailed text summaries
- [x] Fixed dashboard alignment issues (removed hardcoded margins)
- [x] Replaced JSON display with formatted text summaries

## Testing
- [x] Tested click functionality on all chart types
- [x] Verified modal displays correct data
- [x] Checked responsive alignment

## Screenshots
[Attach screenshots if UI changes]

## Related Issues
Closes #123 (if applicable)
```

7. Click **"Create Pull Request"**
8. Add reviewers (e.g., `geetikavasistha-01`)

### 7. Wait for Review

- Reviewers will receive notifications
- They'll check code quality, functionality, and alignment with project standards
- GitHub will show review status: pending / approved / changes requested

### 8. Make Changes if Requested

If reviewers request changes:

```bash
# Stay on your feature branch
git checkout feature/dashboard-charts

# Make the requested changes
# Edit files as needed...

# Stage and commit the updates
git add src/pages/Dashboard.jsx
git commit -m "fix: address review feedback

- Fixed hover state on chart cards
- Updated modal styling per comments
- Added missing prop validation"

# Push the updates (automatically updates the PR)
git push
```

### 9. Update the Same Pull Request

- Every push to the branch automatically updates the Pull Request
- No need to create a new PR
- GitHub tracks all commits and changes
- Reviewers can see new changes in the "Files changed" tab

### 10. Merge After Approval

Once approved:

**Option A: Merge via GitHub UI**
1. Click **"Merge pull request"** button
2. Choose merge strategy:
   - **Create a merge commit** (keeps full history)
   - **Squash and merge** (combines all commits into one)
   - **Rebase and merge** (linear history)
3. Click **"Confirm merge"**

**Option B: Merge via Command Line**
```bash
# Switch to main branch
git checkout main

# Pull latest changes
git pull origin main

# Merge the feature branch
git merge feature/dashboard-charts

# Push to GitHub
git push origin main
```

---

## Branch Naming Conventions

### Feature Branches
```
feature/<descriptive-name>
```
Examples:
- `feature/auth-login`
- `feature/dashboard-charts`
- `feature/upload-multiple-files`
- `feature/rag-query-system`
- `feature/entities-panel`

### Bugfix Branches
```
bugfix/<issue-description>
```
Examples:
- `bugfix/sidebar-alignment`
- `bugfix/chart-render-error`
- `bugfix/api-timeout`

### Hotfix Branches (urgent production fixes)
```
hotfix/<critical-issue>
```
Examples:
- `hotfix/security-vulnerability`
- `hotfix/crash-on-upload`

### Documentation Branches
```
docs/<what-is-being-documented>
```
Examples:
- `docs/api-endpoints`
- `docs/setup-instructions`

### Refactor Branches
```
refactor/<component-or-area>
```
Examples:
- `refactor/chart-components`
- `refactor/api-service-layer`

---

## Recommended Folder Structure

```
CivilLens/
├── .github/                  # GitHub templates and workflows
│   ├── pull_request_template.md
│   └── workflows/
│       └── ci.yml
├── docs/                     # Project documentation
│   ├── SETUP.md
│   ├── API.md
│   └── ARCHITECTURE.md
├── public/                   # Static assets
│   └── favicon.ico
├── server/                   # Backend (Node.js)
│   ├── db/
│   │   └── documents.json
│   ├── routes/
│   │   ├── documents.js
│   │   └── query.js
│   ├── services/
│   │   ├── groqService.js
│   │   ├── pdfExtractor.js
│   │   └── vectorStore.js
│   ├── index.js
│   └── package.json
├── src/                      # Frontend (React)
│   ├── components/
│   │   ├── ChatBar.jsx
│   │   ├── DocumentCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── EntitiesPanel.jsx
│   │   ├── KeyFindings.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── SummaryCard.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Explore.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Upload.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── styles.css
├── .env                      # Environment variables (not in git)
├── .env.example              # Example env file
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.cjs
└── vite.config.js
```

---

## Best Practices for Team Collaboration

### 1. Keep Pull Requests Small
- **Ideal:** 200-400 lines of code
- **Maximum:** 1000 lines
- Focus on one feature or bug fix per PR
- Large PRs are harder to review and more likely to have bugs

### 2. Write Clear Descriptions
- Explain WHAT changed and WHY
- Include screenshots for UI changes
- Link to related issues
- List testing steps

### 3. Review Guidelines
**As a Reviewer:**
- Be constructive and specific
- Explain the "why" behind suggestions
- Approve when code meets standards
- Request changes for issues that must be fixed
- Use comments for minor suggestions

**As an Author:**
- Respond to all comments
- Don't take feedback personally
- Ask questions if unclear
- Make requested changes promptly

### 4. Code Review Checklist

**For Reviewers:**
- [ ] Code follows project conventions
- [ ] No console.log statements left in production code
- [ ] Proper error handling implemented
- [ ] No hardcoded values (use constants/config)
- [ ] Responsive design works on mobile
- [ ] No security vulnerabilities (e.g., exposed API keys)
- [ ] Documentation updated if needed

**For Authors before submitting:**
- [ ] Code builds without errors
- [ ] All tests pass
- [ ] Self-reviewed your own code
- [ ] Removed debugging code
- [ ] Added comments for complex logic

### 5. Communication
- Use GitHub comments for code-specific discussions
- Use Slack/Discord for general questions
- Tag relevant team members in PRs
- Set clear expectations for review timeline

### 6. Handling Conflicts

```bash
# If your branch has conflicts with main
git checkout feature/your-branch
git fetch origin
git rebase origin/main

# Resolve conflicts in your editor
git add .
git rebase --continue

# Push the resolved branch
git push -f origin feature/your-branch
```

### 7. Keeping Branches Updated

```bash
# Regularly sync your feature branch with main
git checkout feature/your-branch
git fetch origin
git rebase origin/main

# Or merge main into your branch
git merge origin/main
```

### 8. Clean Up After Merging

```bash
# Delete local branch after merge
git branch -d feature/your-branch

# Delete remote branch
git push origin --delete feature/your-branch
```

---

## Common Git Commands Reference

```bash
# Check status
git status

# View commit history
git log --oneline --graph

# View changes in working directory
git diff

# View changes staged for commit
git diff --staged

# Discard uncommitted changes
git checkout -- filename

# Stash changes temporarily
git stash

# Apply stashed changes
git stash pop

# View branches
git branch -a

# Switch branches
git checkout branch-name

# Create and switch to new branch
git checkout -b new-branch

# Delete merged branch
git branch -d branch-name

# Force delete unmerged branch
git branch -D branch-name
```

---

## Example: Complete Workflow Session

```bash
# 1. Start fresh
cd CivilLens
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/clickable-charts

# 3. Make changes (edit files in IDE)
# - Modified Dashboard.jsx
# - Added chart click handlers

# 4. Stage and commit
git add src/pages/Dashboard.jsx
git commit -m "feat: add click-to-expand for charts

- Added onClick to all 6 chart components
- Implemented detail modal with text summaries
- Fixed alignment issues"

# 5. Push to GitHub
git push -u origin feature/clickable-charts

# 6. Create PR on GitHub (via browser)
# ... review happens ...

# 7. Make requested changes
git add src/pages/Dashboard.jsx
git commit -m "fix: address review feedback on modal styling"
git push

# 8. After PR is merged
git checkout main
git pull origin main
git branch -d feature/clickable-charts
```

---

## Academic Project Considerations

1. **Document Everything:** Academic projects often require documentation. Keep a `docs/` folder with:
   - Architecture decisions
   - Setup instructions
   - API documentation
   - Meeting notes

2. **Version Control for Reports:** If writing reports/papers alongside code:
   ```
   docs/reports/
   ├── proposal.md
   ├── midterm-report.md
   └── final-report.md
   ```

3. **Tag Milestones:**
   ```bash
   git tag -a v0.1-prototype -m "Initial prototype with basic upload"
   git tag -a v0.5-beta -m "Beta with full dashboard features"
   git tag -a v1.0-release -m "Final release"
   git push origin --tags
   ```

4. **Keep a Clean History:** Use interactive rebase to clean up commits before merging:
   ```bash
   git rebase -i HEAD~5  # Combine/squash last 5 commits
   ```

---

## Need Help?

- **Git documentation:** https://git-scm.com/docs
- **GitHub Pull Request docs:** https://docs.github.com/en/pull-requests
- **Conventional Commits:** https://www.conventionalcommits.org/

---

*This workflow ensures code quality through peer review and maintains a clean project history.*
