// AWSサービス詳細解説データ
const serviceDescriptions = {
    "AWS EC2": {
        name: "Amazon EC2 (Elastic Compute Cloud)",
        description: "AWSクラウド上で仮想サーバーを提供するサービスです。必要に応じてコンピューティング容量を拡張・縮小でき、様々なアプリケーションを実行できます。",
        features: [
            "数分で仮想サーバーを起動",
            "豊富なインスタンスタイプから選択",
            "Auto Scalingで自動スケーリング",
            "従量課金制でコスト効率が良い",
            "セキュリティグループで通信制御"
        ]
    },
    "AWS S3": {
        name: "Amazon S3 (Simple Storage Service)",
        description: "インターネット経由でデータを保存・取得できるオブジェクトストレージサービスです。Webサイト、アプリケーション、バックアップなど様々な用途で利用されます。",
        features: [
            "99.999999999%の耐久性",
            "無制限のストレージ容量",
            "静的Webサイトホスティング",
            "ライフサイクル管理で自動アーカイブ",
            "バージョニング機能"
        ]
    },
    "AWS Lambda": {
        name: "AWS Lambda",
        description: "サーバーを管理することなくコードを実行できるサーバーレスコンピューティングサービスです。イベント駆動でコードが実行され、使用した分だけ課金されます。",
        features: [
            "サーバー管理不要",
            "自動スケーリング",
            "ミリ秒単位の課金",
            "多様なプログラミング言語対応",
            "他のAWSサービスとの連携"
        ]
    },
    "AWS RDS": {
        name: "Amazon RDS (Relational Database Service)",
        description: "クラウド上でリレーショナルデータベースを簡単にセットアップ、運用、スケールできるマネージドサービスです。",
        features: [
            "自動バックアップ",
            "Multi-AZ配置で高可用性",
            "自動ソフトウェアパッチ適用",
            "読み取り専用レプリカ",
            "複数のDBエンジン対応"
        ]
    },
    "AWS DynamoDB": {
        name: "Amazon DynamoDB",
        description: "高性能なNoSQLデータベースサービスです。ミリ秒単位の低レイテンシーと無制限のスケーラビリティを提供します。",
        features: [
            "ミリ秒単位の応答時間",
            "自動スケーリング",
            "サーバーレス",
            "グローバルテーブル",
            "暗号化機能"
        ]
    },
    "AWS CloudFormation": {
        name: "AWS CloudFormation",
        description: "インフラストラクチャをコードとして管理できるサービスです。テンプレートを使用してAWSリソースを自動的にプロビジョニングできます。",
        features: [
            "Infrastructure as Code",
            "スタック管理",
            "ロールバック機能",
            "変更セット",
            "ドリフト検出"
        ]
    },
    "AWS IAM": {
        name: "AWS IAM (Identity and Access Management)",
        description: "AWSサービスへのアクセスを安全に制御するためのサービスです。ユーザー、グループ、ロールを管理し、きめ細かい権限設定が可能です。",
        features: [
            "ユーザーとグループ管理",
            "ロールベースアクセス制御",
            "多要素認証(MFA)",
            "アクセスキー管理",
            "ポリシーによる権限制御"
        ]
    },
    "AWS VPC": {
        name: "Amazon VPC (Virtual Private Cloud)",
        description: "AWS内に論理的に分離されたプライベートネットワーク環境を構築できるサービスです。ネットワーク設定を完全に制御できます。",
        features: [
            "プライベートIPアドレス範囲",
            "サブネット作成",
            "ルートテーブル設定",
            "セキュリティグループ",
            "NACLによるネットワーク制御"
        ]
    },
    "AWS CloudWatch": {
        name: "Amazon CloudWatch",
        description: "AWSリソースとアプリケーションの監視サービスです。メトリクス収集、ログ管理、アラーム設定が可能です。",
        features: [
            "リアルタイム監視",
            "カスタムメトリクス",
            "ログ集約と分析",
            "アラーム機能",
            "ダッシュボード作成"
        ]
    },
    "AWS API Gateway": {
        name: "Amazon API Gateway",
        description: "RESTful APIとWebSocket APIを作成、公開、維持、監視、保護するためのフルマネージドサービスです。",
        features: [
            "API作成と管理",
            "認証・認可機能",
            "レート制限",
            "APIキー管理",
            "ステージング環境"
        ]
    },
    "AWS Route 53": {
        name: "Amazon Route 53",
        description: "高可用性でスケーラブルなDNSウェブサービスです。ドメイン名をIPアドレスに変換し、トラフィックルーティングを行います。",
        features: [
            "DNS名前解決",
            "ヘルスチェック",
            "トラフィックルーティング",
            "ドメイン登録",
            "DNSSECサポート"
        ]
    },
    "AWS CloudFront": {
        name: "Amazon CloudFront",
        description: "グローバルなコンテンツ配信ネットワーク(CDN)サービスです。世界中のエッジロケーションからコンテンツを高速配信します。",
        features: [
            "グローバルエッジネットワーク",
            "低レイテンシー配信",
            "DDoS攻撃保護",
            "SSL/TLS暗号化",
            "リアルタイム分析"
        ]
    },
    "AWS ECS": {
        name: "Amazon ECS (Elastic Container Service)",
        description: "Dockerコンテナを簡単に実行、停止、管理できるフルマネージドコンテナオーケストレーションサービスです。",
        features: [
            "コンテナオーケストレーション",
            "Auto Scaling",
            "ロードバランサー統合",
            "サービス検出",
            "タスク定義管理"
        ]
    },
    "AWS EKS": {
        name: "Amazon EKS (Elastic Kubernetes Service)",
        description: "Kubernetesを使用してコンテナ化されたアプリケーションを実行するためのマネージドサービスです。",
        features: [
            "マネージドKubernetes",
            "高可用性コントロールプレーン",
            "自動アップデート",
            "IAM統合",
            "VPC統合"
        ]
    },
    "AWS SageMaker": {
        name: "Amazon SageMaker",
        description: "機械学習モデルを構築、トレーニング、デプロイするためのフルマネージドサービスです。データサイエンティストと開発者向けの統合環境を提供します。",
        features: [
            "Jupyter Notebook環境",
            "自動モデルチューニング",
            "ワンクリックデプロイ",
            "A/Bテスト機能",
            "組み込みアルゴリズム"
        ]
    },
    "AWS Bedrock": {
        name: "Amazon Bedrock",
        description: "生成AIアプリケーションを構築するための基盤サービスです。複数のAIモデルにAPIでアクセスでき、独自データでカスタマイズ可能です。",
        features: [
            "複数の基盤モデル",
            "カスタムモデル作成",
            "RAG機能",
            "セキュアなAPI",
            "ファインチューニング"
        ]
    },
    "AWS Kinesis": {
        name: "Amazon Kinesis",
        description: "リアルタイムでストリーミングデータを収集、処理、分析するためのサービス群です。大量のデータを低レイテンシーで処理できます。",
        features: [
            "リアルタイムデータ処理",
            "自動スケーリング",
            "データ保持期間設定",
            "複数コンシューマー対応",
            "分析ツール統合"
        ]
    },
    "AWS Redshift": {
        name: "Amazon Redshift",
        description: "ペタバイト規模のデータウェアハウスサービスです。高速なクエリ実行と分析処理を提供し、ビジネスインテリジェンスに活用できます。",
        features: [
            "列指向ストレージ",
            "並列処理",
            "自動バックアップ",
            "暗号化機能",
            "BIツール統合"
        ]
    },
    "AWS Glue": {
        name: "AWS Glue",
        description: "データの準備と変換を行うサーバーレスETLサービスです。データカタログ機能も提供し、データの検出と管理を支援します。",
        features: [
            "サーバーレスETL",
            "データカタログ",
            "自動スキーマ検出",
            "ジョブスケジューリング",
            "データ品質チェック"
        ]
    },
    "AWS Athena": {
        name: "Amazon Athena",
        description: "S3に保存されたデータに対してSQLクエリを実行できるサーバーレス分析サービスです。インフラ管理不要で即座に分析を開始できます。",
        features: [
            "サーバーレスクエリ",
            "標準SQL対応",
            "様々なデータ形式対応",
            "結果のS3保存",
            "従量課金制"
        ]
    }
};

// デフォルトの解説（未定義サービス用）
function getDefaultDescription(serviceName) {
    return {
        name: serviceName,
        description: `${serviceName}は、AWSが提供するクラウドサービスの一つです。このサービスについて詳しく学習することで、クラウドアーキテクチャの理解が深まります。`,
        features: [
            "AWSクラウドサービス",
            "スケーラブルな設計",
            "従量課金制",
            "高可用性",
            "セキュリティ機能"
        ]
    };
}