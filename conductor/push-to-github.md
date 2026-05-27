# Push to GitHub

**Objective:** Push the current project to the remote GitHub repository `https://github.com/will702/BinusFlow.git`.

**Implementation Steps:**
1. Run `git init` to initialize the repository if it hasn't been already.
2. Run `git add .` to stage all current files.
3. Run `git commit -m "Initial commit"` to commit the changes.
4. Run `git branch -M main` to ensure the primary branch is named `main`.
5. Run `git remote add origin https://github.com/will702/BinusFlow.git` to add the remote repository. If `origin` already exists, update it using `git remote set-url origin https://github.com/will702/BinusFlow.git`.
6. Run `git push -u origin main` to push the code.

**Verification:**
- The command `git push -u origin main` should succeed without errors.
