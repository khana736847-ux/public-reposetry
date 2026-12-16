# LaunchPad — DevOps Practice Website

A responsive static website created to practice Git, GitHub, Jenkins, and CI testing.

## Project files

- `index.html` — website structure
- `styles.css` — responsive design
- `app.js` — small interactive demo form
- `test/site.test.js` — automated checks using Node's built-in test runner
- `Jenkinsfile` — Jenkins pipeline

## Run locally

Install Node.js, then run:

```bash
npm test
```

To preview the website, open `index.html` in a browser or run a local static server.

## Jenkins setup

1. Install the Jenkins NodeJS plugin.
2. In **Manage Jenkins → Tools**, add a NodeJS installation named **NodeJS**.
3. Create a **Pipeline** job and select **Pipeline script from SCM**.
4. Choose **Git** and enter this repository URL:
   `https://github.com/khana736847-ux/public-reposetry.git`
5. Set branch to `*/main` and script path to `Jenkinsfile`.
6. Save and click **Build Now**.

The pipeline checks out the repository, runs `npm test`, and verifies that the homepage exists.

> If your Jenkins agent runs Linux instead of Windows, replace the `bat` steps in Jenkinsfile with `sh` steps.
