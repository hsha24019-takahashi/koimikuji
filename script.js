const fortunes=[
    "大吉💖素敵な出会いがあるかも！",
    "中吉😊少し勇気を出すといいことが起きる",
    "小吉　今日は無理せずゆっくり以降行こう",
    "凶　無理せず慎重に行動しよう"
];

// ボタンと表示エリアを取得
const button= document.getElementById("たまご");
const result= document.getElementById("れたす");

//　ボタンがクリックされたときの処理
button.addEventListener("click", function() {
    const randomNumber = Math.floor(Math.random() * fortunes.length)

    //結果を表示
    result.textContent = fortunes[( randomNumber)];
});

