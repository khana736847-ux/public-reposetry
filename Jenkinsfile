pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'test -f index.html'
                echo 'Static website build check completed.'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: LaunchPad website checks passed.'
        }
        failure {
            echo 'FAILED: Check the stage logs above.'
        }
    }
}
