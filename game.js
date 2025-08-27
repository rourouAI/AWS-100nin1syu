// ゲーム状態管理
let gameState = {
    mode: 'classic',
    genre: 'all',
    difficulty: 'easy',
    currentPoem: null,
    availableCards: [],
    isReading: false,
    isPenalty: false,
    cardCount: 0,
    collectedCards: []
};

// モード選択
function setMode(mode) {
    gameState.mode = mode;
    document.getElementById('mode-select').style.display = 'none';
    
    if (mode === 'aws') {
        document.getElementById('genre-select').style.display = 'block';
        document.querySelector('header h1').textContent = 'AWS百人一首ゲーム';
    } else {
        document.getElementById('difficulty-select').style.display = 'block';
        document.querySelector('header h1').textContent = '🎴 百人一首ゲーム';
    }
}

// ジャンル選択
function setGenre(genre) {
    gameState.genre = genre;
    document.getElementById('genre-select').style.display = 'none';
    document.getElementById('difficulty-select').style.display = 'block';
}

// ゲーム開始
function startGame(difficulty) {
    gameState.difficulty = difficulty;
    document.getElementById('difficulty-select').style.display = 'none';
    document.getElementById('game-area').style.display = 'block';
    document.getElementById('inventory').style.display = 'block';
    
    initializeInventory();
    nextRound();
    updateDisplay();
}

// 獲得札表示初期化
function initializeInventory() {
    const cardDisplay = document.getElementById('card-display');
    cardDisplay.innerHTML = 'まだ獲得した札はありません';
}

// 次のラウンド
function nextRound() {
    if (gameState.isPenalty) {
        gameState.isPenalty = false;
        document.getElementById('penalty').style.display = 'none';
    }
    

    
    // モードとジャンルに応じて歌を選択
    let poemData;
    if (gameState.mode === 'aws') {
        // 手動作成データが存在するか確認
        if (typeof getAllManualServicesByCategory === 'function') {
            poemData = getAllManualServicesByCategory(gameState.genre);
        } else if (typeof getCompleteServicesByCategory === 'function') {
            poemData = getCompleteServicesByCategory(gameState.genre);
        } else {
            // フォールバック: 既存の20首を使用
            poemData = awsHyakuninIsshu || [];
        }
    } else {
        poemData = hyakuninIsshu;
    }
    
    if (!poemData || poemData.length === 0) {
        console.error('データが読み込まれていません');
        return;
    }
    
    gameState.currentPoem = poemData[Math.floor(Math.random() * poemData.length)];
    
    // 取り札を生成
    generateCards();
    
    // 表示更新
    document.getElementById('upper-verse').textContent = '';
    document.getElementById('lower-verse').textContent = '';
    document.getElementById('message').textContent = '読み上げボタンを押してください';
    
    updateDisplay();
}

// 取り札生成
function generateCards() {
    const settings = gameState.mode === 'aws' ? awsDifficultySettings[gameState.difficulty] : difficultySettings[gameState.difficulty];
    const container = document.getElementById('torifuda-container');
    container.innerHTML = '';
    
    // 正解の札を含む札のセットを作成
    const cards = [gameState.currentPoem];
    
    // ダミーの札を追加
    let poemData;
    if (gameState.mode === 'aws') {
        // 手動作成データが存在するか確認
        if (typeof getAllManualServicesByCategory === 'function') {
            poemData = getAllManualServicesByCategory(gameState.genre);
        } else if (typeof getCompleteServicesByCategory === 'function') {
            poemData = getCompleteServicesByCategory(gameState.genre);
        } else {
            // フォールバック: 既存の20首を使用
            poemData = awsHyakuninIsshu || [];
        }
    } else {
        poemData = hyakuninIsshu;
    }
    
    if (!poemData || poemData.length === 0) {
        console.error('データが読み込まれていません');
        return;
    }
    
    while (cards.length < settings.cardCount) {
        const randomPoem = poemData[Math.floor(Math.random() * poemData.length)];
        if (!cards.find(card => card.id === randomPoem.id)) {
            cards.push(randomPoem);
        }
    }
    
    // シャッフル
    cards.sort(() => Math.random() - 0.5);
    gameState.availableCards = cards;
    
    // 札を表示
    cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = 'torifuda';
        const lowerParts = card.lower.split(' ');
        const formattedLower = lowerParts.length >= 2 ? 
            `${lowerParts[0]}<br>${lowerParts.slice(1).join(' ')}` : card.lower;
        
        cardElement.innerHTML = `
            <div style="font-weight: bold; color: #2d1810;">${formattedLower}</div>
        `;
        cardElement.onclick = () => selectCard(card);
        container.appendChild(cardElement);
    });
}

// AWS Polly音声合成
async function synthesizeSpeech(text) {
    try {
        // Web Speech API を使用（Pollyの代替として）
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.8;
        utterance.pitch = 1.0;
        
        // 日本語音声を選択
        const voices = speechSynthesis.getVoices();
        const japaneseVoice = voices.find(voice => voice.lang.includes('ja'));
        if (japaneseVoice) {
            utterance.voice = japaneseVoice;
        }
        
        return new Promise((resolve) => {
            utterance.onend = resolve;
            speechSynthesis.speak(utterance);
        });
    } catch (error) {
        console.error('音声合成エラー:', error);
    }
}

// 読み上げ
async function readPoem() {
    if (gameState.isReading || gameState.isPenalty) return;
    
    gameState.isReading = true;
    document.getElementById('read-button').disabled = true;
    document.getElementById('message').textContent = '読み上げ中...';
    document.getElementById('reader-character').textContent = '🗣️🤖';
    
    // 上の句を表示と音声読み上げ
    document.getElementById('upper-verse').textContent = gameState.currentPoem.upper;
    await synthesizeSpeech(gameState.currentPoem.upper);
    
    // 少し間を置く
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 下の句を表示と音声読み上げ
    document.getElementById('lower-verse').textContent = gameState.currentPoem.lower;
    await synthesizeSpeech(gameState.currentPoem.lower);
    
    document.getElementById('message').textContent = '札を選んでください！';
    document.getElementById('reader-character').textContent = '🤖';
    gameState.isReading = false;
    document.getElementById('read-button').disabled = false;
}

// 札選択
function selectCard(selectedCard) {
    if (gameState.isPenalty) return;
    
    if (selectedCard.id === gameState.currentPoem.id) {
        // 正解
        handleCorrectAnswer(selectedCard);
    } else {
        // 不正解（お手つき）
        handleWrongAnswer(selectedCard);
    }
}

// 正解処理
async function handleCorrectAnswer(card) {
    gameState.cardCount++;
    gameState.collectedCards.push(card);
    
    // 札にエフェクト
    const cardElements = document.querySelectorAll('.torifuda');
    cardElements.forEach(el => {
        if (el.innerHTML.includes(card.lower)) {
            el.classList.add('correct');
        }
    });
    
    // 獲得札表示更新
    await updateCardDisplay();
    
    document.getElementById('message').textContent = '正解！素晴らしい！';
    
    // 簡単レベルかつAWSモードの場合、サービス解説を表示
    if (gameState.difficulty === 'easy' && gameState.mode === 'aws') {
        showServiceDescription(card.author);
    } else {
        setTimeout(() => {
            nextRound();
        }, 2000);
    }
}

// サービス解説ポップアップ表示
function showServiceDescription(serviceName) {
    const description = serviceDescriptions[serviceName] || getDefaultDescription(serviceName);
    
    document.getElementById('service-name').textContent = description.name;
    document.getElementById('service-description').textContent = description.description;
    
    const featuresHtml = `
        <h4>主な機能・特徴:</h4>
        <ul>
            ${description.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
    `;
    document.getElementById('service-features').innerHTML = featuresHtml;
    
    document.getElementById('service-popup').style.display = 'flex';
}

// ポップアップを閉じる
function closeServicePopup() {
    document.getElementById('service-popup').style.display = 'none';
    setTimeout(() => {
        nextRound();
    }, 500);
}

// トップに戻る関数
function goToTop() {
    // ゲームをリセットしてモード選択に戻る
    gameState = {
        mode: 'classic',
        genre: 'all',
        difficulty: 'easy',
        currentPoem: null,
        availableCards: [],
        isReading: false,
        isPenalty: false,
        cardCount: 0,
        collectedCards: []
    };
    
    // 全ての画面を非表示
    document.getElementById('mode-select').style.display = 'block';
    document.getElementById('genre-select').style.display = 'none';
    document.getElementById('difficulty-select').style.display = 'none';
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('inventory').style.display = 'none';
    
    // タイトルをリセット
    document.querySelector('header h1').textContent = '🎴 百人一首ゲーム';
    
    updateDisplay();
}

// ポップアップイベントリスナー設定
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('close-popup').onclick = closeServicePopup;
    document.getElementById('continue-button').onclick = closeServicePopup;
    
    // ポップアップ外をクリックで閉じる
    document.getElementById('service-popup').onclick = function(e) {
        if (e.target === this) {
            closeServicePopup();
        }
    };
    
    updateDisplay();
});

// 不正解処理
function handleWrongAnswer(card) {
    gameState.isPenalty = true;
    
    // 札にエフェクト
    const cardElements = document.querySelectorAll('.torifuda');
    cardElements.forEach(el => {
        if (el.innerHTML.includes(card.author)) {
            el.classList.add('wrong');
        }
    });
    
    document.getElementById('message').textContent = 'お手つき！';
    document.getElementById('penalty').style.display = 'block';
    
    // ペナルティ時間
    const settings = gameState.mode === 'aws' ? awsDifficultySettings[gameState.difficulty] : difficultySettings[gameState.difficulty];
    setTimeout(() => {
        nextRound();
    }, settings.penaltyTime);
}

// 獲得札表示更新
async function updateCardDisplay() {
    const cardDisplay = document.getElementById('card-display');
    if (gameState.collectedCards.length === 0) {
        cardDisplay.innerHTML = 'まだ獲得した札はありません';
    } else {
        cardDisplay.innerHTML = '';
        for (let i = 0; i < gameState.collectedCards.length; i++) {
            const card = gameState.collectedCards[i];
            const cardBack = document.createElement('div');
            cardBack.className = 'card-back';
            cardBack.style.zIndex = i;
            cardBack.style.transform = `translate(${i * 3}px, ${i * -2}px)`;
            
            // Nova生成アイコンを使用
            const icon = await getServiceIconWithNova(card.author);
            if (icon.startsWith('data:image')) {
                cardBack.innerHTML = `<img src="${icon}" style="width: 32px; height: 32px; border-radius: 4px;" alt="${card.author}">`;
            } else {
                cardBack.innerHTML = icon;
            }
            
            cardDisplay.appendChild(cardBack);
        }
    }
}

// サービスアイコン取得
function getServiceIcon(author) {
    const serviceIcons = {
        'AWS EC2': '🖥️',
        'AWS S3': '🗄️',
        'AWS Lambda': '⚡',
        'AWS RDS': '📊',
        'AWS DynamoDB': '🗺️',
        'AWS CloudFormation': '🏗️',
        'AWS IAM': '🔐',
        'AWS VPC': '🌐',
        'AWS CloudWatch': '👁️',
        'AWS API Gateway': '🚪',
        'AWS Route 53': '🌍',
        'AWS CloudFront': '🌎',
        'AWS ECS': '📦',
        'AWS EKS': '⚙️',
        'AWS SageMaker': '🤖',
        'AWS Bedrock': '🧠',
        'AWS Kinesis': '🌊',
        'AWS Redshift': '📊',
        'AWS Glue': '🤝',
        'AWS Athena': '🔍'
    };
    
    // 古典百人一首の場合
    if (!author.startsWith('AWS')) {
        return '🎴';
    }
    
    return serviceIcons[author] || '☁️';
}

// 表示更新
function updateDisplay() {
    document.getElementById('card-count').textContent = gameState.cardCount;
}

// ゲームリセット
function resetGame() {
    gameState = {
        mode: 'classic',
        genre: 'all',
        difficulty: 'easy',
        currentPoem: null,
        availableCards: [],
        isReading: false,
        isPenalty: false,
        cardCount: 0,
        collectedCards: []
    };
    
    document.getElementById('mode-select').style.display = 'block';
    document.getElementById('genre-select').style.display = 'none';
    document.getElementById('difficulty-select').style.display = 'none';
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('inventory').style.display = 'none';
    
    // タイトルをリセット
    document.querySelector('header h1').textContent = '🎴 百人一首ゲーム';
    
    updateDisplay();
}



// 初期化
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
});