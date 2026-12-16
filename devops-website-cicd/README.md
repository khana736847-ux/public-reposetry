# DevOps Website - Automatic Jenkins CI/CD

A small static website for practicing GitHub -> Jenkins -> Docker -> Nginx deployment on a local Windows/Docker Desktop machine.

## Files
- `site/`: website HTML, CSS and JavaScript
- `Dockerfile`: packages the website into an Nginx container
- `Jenkinsfile`: checks out code, tests files, builds an image and replaces the running container

## Local test (optional)
From this folder, run:
```bash
docker build -t devops-website:latest .
docker run -d --name devops-website -p 8084:80 devops-website:latest
```
Open http://localhost:8084

## Jenkins setup
Create a Pipeline job and choose **Pipeline script from SCM**:
- SCM: Git
- Repository URL: your GitHub repository URL
- Branch: `*/main`
- Script Path: `Jenkinsfile`

The Jenkins container must have access to the Docker daemon (commonly via the Docker socket) and the `docker` CLI. The host port `8084` must be free.

The Jenkinsfile uses `pollSCM('* * * * *')`: Jenkins checks for GitHub changes approximately every minute. A public webhook is not required for this local practice setup.
