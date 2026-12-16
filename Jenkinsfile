
pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')
    }

    environment {
        IMAGE_NAME = 'devops-website:latest'
        CONTAINER_NAME = 'devops-website'
        HOST_PORT = '8084'
    }

    stages {
        stage('Test Website') {
            steps {
                dir('devops-website-cicd') {
                    sh '''
                        test -f site/index.html
                        test -f site/style.css
                        test -f site/script.js
                        grep -q 'OpsPilot | DevOps Dashboard' site/index.html
                        echo "All Website Tests Passed!"
                    '''
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('devops-website-cicd') {
                    sh 'docker build -t "$IMAGE_NAME" .'
                }
            }
        }

        stage('Deploy Website') {
            steps {
                sh '''
                    docker rm -f "$CONTAINER_NAME" 2>/dev/null || true
                    docker run -d \
                      --name "$CONTAINER_NAME" \
                      --restart unless-stopped \
                      -p "$HOST_PORT:80" \
                      "$IMAGE_NAME"
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh '''
                    sleep 3
                    docker exec "$CONTAINER_NAME" \
                      wget -qO- http://127.0.0.1/ | grep -q "OpsPilot | DevOps Dashboard"
                    echo "Deployment Successful!"
                '''
            }
        }
    }

    post {
        success {
            echo 'Website deployed at http://localhost:8084'
        }
        failure {
            echo 'Deployment failed. Check Console Output.'
        }
    }
}
