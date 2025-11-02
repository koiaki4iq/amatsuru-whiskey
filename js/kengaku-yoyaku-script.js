// ドキュメントの準備ができたら実行

$(function() {
    // 定休日を設定（0:日, 1:月, 2:火, 3:水, 4:木, 5:金, 6:土）
    const holidayDays = [7, 7]; 

    $(".kengaku-yoyaku-date").datepicker({
        // ------------------------------------
        // 基本設定
        // ------------------------------------
        dateFormat: 'yy年mm月dd日', 
        // 'button'から'focus'に変更し、ボタンを非表示にする
        showOn: 'focus',            // テキストボックスをクリック（フォーカス）したときだけカレンダーを表示
        buttonText: '',             // ボタンは表示されないが、念のためテキストを空に

        // カレンダーが表示される直前に、カレンダー本体に専用IDを付与する
        beforeShow: function(input, inst) {
            // カレンダー本体のdivに、CSSで使うためのIDを割り当てる
            inst.dpDiv.attr('id', 'kengaku-yoyaku-calendar');
        },

        // ------------------------------------
        // 選択範囲の制限 (翌日〜1ヶ月先)
        // ------------------------------------
        minDate: '+1d', 
        maxDate: '+1m', 

        // ------------------------------------
        // 定休日の無効化
        // ------------------------------------
        beforeShowDay: function(date) {
            const dayOfWeek = date.getDay(); 
            
            if (holidayDays.includes(dayOfWeek)) {
                return [false, 'kengaku-yoyaku-holiday', '定休日'];
            }
            
            return [true, '']; 
        }
    });
});
