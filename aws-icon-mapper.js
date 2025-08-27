// AWSサービスアイコンマッピング
const awsServiceIconMap = {
    // Compute
    'AWS EC2': 'icons/Arch_Compute/48/Arch_Amazon-EC2_48.svg',
    'AWS Lambda': 'icons/Arch_Compute/48/Arch_AWS-Lambda_48.png',
    'AWS ECS': 'icons/Arch_Containers/48/Arch_Amazon-Elastic-Container-Service_48.png',
    'AWS EKS': 'icons/Arch_Containers/48/Arch_Amazon-Elastic-Kubernetes-Service_48.png',
    'AWS Fargate': 'icons/Arch_Compute/48/Arch_AWS-Fargate_48.png',
    'AWS Batch': 'icons/Arch_Compute/48/Arch_AWS-Batch_48.png',
    'AWS Elastic Beanstalk': 'icons/Arch_Compute/48/Arch_AWS-Elastic-Beanstalk_48.png',
    'AWS App Runner': 'icons/Arch_Compute/48/Arch_AWS-App-Runner_48.png',
    
    // Storage
    'AWS S3': 'icons/Arch_Storage/48/Arch_Amazon-Simple-Storage-Service_48.png',
    'AWS EBS': 'icons/Arch_Storage/48/Arch_Amazon-Elastic-Block-Store_48.png',
    'AWS EFS': 'icons/Arch_Storage/48/Arch_Amazon-Elastic-File-System_48.png',
    
    // Database
    'AWS RDS': 'icons/Arch_Database/48/Arch_Amazon-RDS_48.png',
    'AWS DynamoDB': 'icons/Arch_Database/48/Arch_Amazon-DynamoDB_48.png',
    'AWS ElastiCache': 'icons/Arch_Database/48/Arch_Amazon-ElastiCache_48.png',
    'AWS Redshift': 'icons/Arch_Analytics/48/Arch_Amazon-Redshift_48.png',
    'AWS Aurora': 'icons/Arch_Database/48/Arch_Amazon-Aurora_48.png',
    
    // Networking
    'AWS VPC': 'icons/Arch_Networking-Content-Delivery/48/Arch_Amazon-VPC_48.png',
    'AWS CloudFront': 'icons/Arch_Networking-Content-Delivery/48/Arch_Amazon-CloudFront_48.png',
    'AWS Route 53': 'icons/Arch_Networking-Content-Delivery/48/Arch_Amazon-Route-53_48.png',
    'AWS API Gateway': 'icons/Arch_Networking-Content-Delivery/48/Arch_Amazon-API-Gateway_48.png',
    
    // Machine Learning
    'AWS SageMaker': 'icons/Arch_Machine-Learning/48/Arch_Amazon-SageMaker_48.png',
    'AWS Bedrock': 'icons/Arch_Machine-Learning/48/Arch_Amazon-Bedrock_48.png',
    'AWS Comprehend': 'icons/Arch_Machine-Learning/48/Arch_Amazon-Comprehend_48.png',
    'AWS Rekognition': 'icons/Arch_Machine-Learning/48/Arch_Amazon-Rekognition_48.png',
    
    // Analytics
    'AWS Athena': 'icons/Arch_Analytics/48/Arch_Amazon-Athena_48.png',
    'AWS EMR': 'icons/Arch_Analytics/48/Arch_Amazon-EMR_48.png',
    'AWS Kinesis': 'icons/Arch_Analytics/48/Arch_Amazon-Kinesis_48.png',
    'AWS Glue': 'icons/Arch_Analytics/48/Arch_AWS-Glue_48.png',
    
    // Security
    'AWS IAM': 'icons/Arch_Security-Identity-Compliance/48/Arch_AWS-Identity-and-Access-Management_48.png',
    'AWS KMS': 'icons/Arch_Security-Identity-Compliance/48/Arch_AWS-Key-Management-Service_48.png',
    'AWS Cognito': 'icons/Arch_Security-Identity-Compliance/48/Arch_Amazon-Cognito_48.png',
    
    // Management
    'AWS CloudWatch': 'icons/Arch_Management-Governance/48/Arch_Amazon-CloudWatch_48.png',
    'AWS CloudFormation': 'icons/Arch_Management-Governance/48/Arch_AWS-CloudFormation_48.png',
    'AWS Systems Manager': 'icons/Arch_Management-Governance/48/Arch_AWS-Systems-Manager_48.png'
};

// サービス名からアイコンパスを取得
function getServiceIconPath(serviceName) {
    return awsServiceIconMap[serviceName] || 'icons/Arch_General-Icons/48/Arch_AWS-Cloud_48.png';
}

// アイコンが存在するかチェック
function checkIconExists(iconPath) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = iconPath;
    });
}