const seasonData = {
  spring: {
    title: "春天适合去玉渊潭和颐和园",
    description: "春季气温回升，花期丰富，适合做“城市公园 + 古典园林”的轻松路线。"
  },
  summer: {
    title: "夏天适合傍晚逛什刹海和亮马河",
    description: "白天可以安排室内展馆，傍晚再去水边和夜景区域，整体会更舒服。"
  },
  autumn: {
    title: "秋天是北京最稳的旅行季",
    description: "天高云淡，银杏和红叶上线，香山、地坛和故宫周边都很适合拍照。"
  },
  winter: {
    title: "冬天适合看雪景和感受节日氛围",
    description: "北海、故宫雪景很有辨识度，吃一顿热乎的铜锅涮肉会非常应景。"
  }
};

const buttons = document.querySelectorAll(".season-button");
const title = document.querySelector("#season-title");
const description = document.querySelector("#season-description");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const { season } = button.dataset;
    const selected = seasonData[season];

    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    title.textContent = selected.title;
    description.textContent = selected.description;
  });
});
