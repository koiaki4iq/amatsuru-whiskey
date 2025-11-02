// HTMLが完全に読み込まれた後に実行
$(document).ready(function(){
    // クラス名「about-zyoryuzyo-container」を対象にSlickを初期化
    $('.about-zyoryuzyo-container').slick({
        // --- 機能設定 ---
        infinite: true,         // 無限ループ（4枚目から1枚目に戻る）
        arrows: false,          // 矢印非表示
        dots: false,            // ドット非表示
        swipeToSlide: true,     // スワイプでスムーズにスライド
        
        // --- 見切れ表示設定 ---
        slidesToShow: 1,        // 一度に3枚表示
        centerMode: true,       // 中央のスライドを基準にする（見切れ表示に必須）
        
        // 見切れ具合の調整: 左右50pxずつ見切れるように設定
        centerPadding: '25%', 
    });
});