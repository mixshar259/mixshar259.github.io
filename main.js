const $$g = document.getElementById.bind(document);
const $$e = document.createElement.bind(document);
const FIVEROW = [["木", "火", "土", "金", "水"], ["肝", "心", "脾", "肺", "肾"], ["胆", "小肠", "胃", "大肠", "膀胱"], ["目", "舌", "口", "鼻", "耳"], ["筋", "脉", "肉", "皮", "骨"], ["怒", "喜", "思", "悲", "恐"], ["酸", "苦", "甘", "辛", "咸"], ["爪", "面", "唇", "毛", "发"], ["泪", "汗", "涎", "涕", "唾"], ["青", "赤", "黄", "白", "黑"], ["魂", "神", "意", "魄", "志"]];
const ACT_DIV = $$g("1");
let curPair = [0, 0, 0]
let curAns = 0;
function getRandomPair() {
    let iRow = Math.floor(Math.random() * 5);
    let iPairLeft = Math.floor(Math.random() * 10);
    let iPairRight = Math.floor(Math.random() * (10 - iPairLeft)) + iPairLeft + 1;
    curPair = [iRow, iPairLeft, iPairRight]
}
function whichRow() {
    getRandomPair();
    $$g("10").innerHTML = FIVEROW[curPair[2]][curPair[0]] + "的元素是：";
    let arr = Array.from({ length: 5 }, (_, i) => i);
    for (let i = 4; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
        $$g("1" + (i + 1)).innerHTML = FIVEROW[0][arr[i]]
    }
    $$g("11").innerHTML = FIVEROW[0][arr[0]];
    curAns = arr.indexOf(curPair[0])
}
function rowMatchDoubleQuiz() { }
function onAnswer(iAns) {
    let bingo = iAns == curAns;
    $$g("1").style.background = bingo ? "green" : "red";
    if (bingo) { setTimeout(() => { $$g("1").style.background = "gold"; whichRow() }, 500) }
}
whichRow();