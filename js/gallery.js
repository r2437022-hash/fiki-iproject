// ギャラリー画像の配列
const galleryImages = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentIndex = 0;

// 画像をクリックしたときの処理
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // 背景スクロールを無効化
    });
});

// ライトボックスの更新
function updateLightboxImage() {
    lightboxImg.src = galleryImages[currentIndex].src;
    lightboxImg.alt = galleryImages[currentIndex].alt;
}

// 閉じるボタン
lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // 背景スクロールを有効化
});

// 前の画像ボタン
lightboxPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
});

// 次の画像ボタン
lightboxNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateLightboxImage();
});

// キーボード操作
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
            break;
        case 'ArrowLeft':
            currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
            updateLightboxImage();
            break;
        case 'ArrowRight':
            currentIndex = (currentIndex + 1) % galleryImages.length;
            updateLightboxImage();
            break;
    }
});

// 背景クリックで閉じる
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});