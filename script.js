const state = {
  screen: "home",
  food: "火锅",
  restaurantIndex: 1,
  buddyIndex: 0,
  flow: 0,
  saved: ["潮发潮汕牛肉店（石牌桥店）", "Wagas沃歌斯（广州天河万菱汇店）"],
};

const flowLabels = [
  "未选择状态",
  "已选择偏好",
  "匹配中",
  "待邀约",
  "邀约待确认",
  "邀约成功",
  "待见面",
  "午餐进行中",
  "待评价",
  "已完成",
];

const restaurants = [
  {
    name: "胖喵胖喵",
    logo: "胖喵",
    mall: "万菱汇",
    distance: "150米",
    score: "4.6",
    type: "创意简餐",
    price: "￥63/人",
    visited: "892人去过",
    quote: "猫系小店，轻松聊天刚刚好。",
  },
  {
    name: "潮发潮汕牛肉店（石牌桥店）",
    logo: "潮发",
    mall: "距万菱汇",
    distance: "191米",
    score: "4.7",
    type: "牛肉火锅",
    price: "￥87/人",
    visited: "1249人去过",
    quote: "胸口捞有牛奶香，口感超好，极力推荐。",
  },
  {
    name: "椰贵贵 贵州酸汤火锅",
    logo: "椰贵",
    mall: "天河路",
    distance: "260米",
    score: "4.5",
    type: "酸汤火锅",
    price: "￥76/人",
    visited: "618人去过",
    quote: "酸香开胃，适合想换口味的一天。",
  },
  {
    name: "半善山老火锅",
    logo: "半善",
    mall: "体育西",
    distance: "350米",
    score: "4.4",
    type: "四川火锅",
    price: "￥92/人",
    visited: "733人去过",
    quote: "辣度够劲，适合下班前补一点能量。",
  },
];

const buddies = [
  {
    name: "小卢",
    pinyin: "XiaoLu",
    gender: "♂",
    distance: "距离您150m",
    company: "xx科技",
    job: "设计师",
    age: "24",
    skill: "AIGC修图；产品建模",
    topic: "公司八卦、技能交换",
    tags: ["#清淡不辣", "#广东菜", "#轻食简餐", "#好味性价比"],
    rest: "午休时间12:00-14:00",
  },
  {
    name: "哔哔",
    pinyin: "BiBi",
    gender: "♀",
    distance: "距离您230m",
    company: "xx设计",
    job: "市场经理",
    age: "23",
    skill: "Excel数据分析；探店不踩雷",
    topic: "职业规划、兴趣爱好",
    tags: ["#火锅", "#清淡", "#粤菜", "#偶尔麻辣"],
    rest: "午休时间12:15-14:00",
  },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function setFlow(index) {
  state.flow = index;
  $("#flowState").textContent = flowLabels[index];
}

function showScreen(id) {
  state.screen = id;
  $$(".screen").forEach((screen) => screen.classList.toggle("active", screen.id === id));
  $$(".screen-tabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === id);
  });
  const flowMap = { home: 0, loading: 2, search: 3, invite: 4, chat: 6, profile: 1, review: 8 };
  setFlow(flowMap[id] ?? state.flow);
}

function renderRestaurant() {
  const item = restaurants[state.restaurantIndex];
  $("#restaurantDetail").innerHTML = `
    <div class="restaurant-logo">${item.logo}</div>
    <div class="restaurant-copy">
      <h3>${item.name}</h3>
      <p>${item.mall} <span class="score">${item.distance}</span></p>
      <p><span class="score">${item.score} 超棒</span>　${item.type}　${item.price}　${item.visited}</p>
      <p>城市特色美食　家庭聚餐　干净整洁　可订包间</p>
      <p class="quote">“${item.quote}”</p>
    </div>
    <button class="send-to-buddy" id="sendToBuddy">发送给搭子</button>
  `;
  $("#sendToBuddy").addEventListener("click", () => showScreen("chat"));
  $("#restaurantMessage").innerHTML = `
    <b>${item.name}</b><br>
    距离 ${item.distance}<br>
    <span>我推荐了这家店，一起看看吧！</span>
  `;
}

function buddyMarkup(buddy) {
  return `
    <div class="buddy-profile">
      <div class="avatar-illus" aria-hidden="true">
        <div class="hair"></div><div class="face"></div><div class="body"></div>
      </div>
      <div class="buddy-info">
        <h3>${buddy.name} <small>${buddy.pinyin} ${buddy.gender}</small></h3>
        <p class="distance">${buddy.distance}</p>
        <p><b>公司：</b>${buddy.company}</p>
        <p><b>职业：</b>${buddy.job}</p>
        <p><b>年龄：</b>${buddy.age}</p>
        <p><b>个人技能树：</b>${buddy.skill}</p>
        <p><b>想聊点什么：</b>${buddy.topic}</p>
        <p><b>口味偏好：</b></p>
        <div class="tag-list">${buddy.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <div class="rest-time">${buddy.rest}</div>
      </div>
    </div>
  `;
}

function renderBuddy() {
  const buddy = buddies[state.buddyIndex];
  $("#buddyCard").innerHTML = `
    ${buddyMarkup(buddy)}
    <div class="match-actions">
      <button class="outline-btn" id="swapBuddy">换一位</button>
      <button class="primary-btn" id="inviteBuddyBtn">发起邀约</button>
    </div>
  `;
  $("#inviteBuddy").innerHTML = buddyMarkup(buddy);
  $("#chatBuddyCard").innerHTML = buddyMarkup(buddy);
  $("#swapBuddy").addEventListener("click", swapBuddy);
  $("#inviteBuddyBtn").addEventListener("click", () => showScreen("invite"));
}

function renderSaved() {
  $("#savedList").innerHTML = state.saved.map((name) => {
    const restaurant = restaurants.find((item) => item.name === name) || restaurants[1];
    return `
      <article class="saved-card">
        <div class="restaurant-logo">${restaurant.logo}</div>
        <div>
          <h3>${restaurant.name}</h3>
          <p>${restaurant.mall}　${restaurant.distance}</p>
          <p>${restaurant.score} 超棒　${restaurant.type}　${restaurant.price}</p>
          <p>“${restaurant.quote}”</p>
        </div>
      </article>
    `;
  }).join("");
}

function swapBuddy() {
  state.buddyIndex = (state.buddyIndex + 1) % buddies.length;
  renderBuddy();
}

function shuffleRestaurant() {
  state.restaurantIndex = (state.restaurantIndex + 1) % restaurants.length;
  $$(".map-pin").forEach((pin) => pin.classList.remove("active"));
  const active = $(`.map-pin[data-restaurant="${state.restaurantIndex}"]`);
  if (active) active.classList.add("active");
  renderRestaurant();
}

function startMatching() {
  setFlow(2);
  showScreen("loading");
  window.setTimeout(() => {
    renderRestaurant();
    renderBuddy();
    showScreen("search");
  }, 900);
}

function initEvents() {
  $$(".screen-tabs button, [data-screen]").forEach((button) => {
    button.addEventListener("click", () => showScreen(button.dataset.screen));
  });

  $("#buddyToggle").addEventListener("change", () => {
    $("#home").classList.toggle("menu-open", $("#buddyToggle").checked);
    setFlow(1);
  });

  $$(".food-menu button").forEach((button) => {
    button.addEventListener("click", () => {
      state.food = button.dataset.food;
      setFlow(1);
    });
  });

  $("#startMatch").addEventListener("click", startMatching);
  $("#shuffleRestaurant").addEventListener("click", shuffleRestaurant);

  $$(".map-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      state.restaurantIndex = Number(pin.dataset.restaurant);
      $$(".map-pin").forEach((item) => item.classList.remove("active"));
      pin.classList.add("active");
      renderRestaurant();
    });
  });

  $("#rejectInvite").addEventListener("click", () => {
    swapBuddy();
    showScreen("search");
  });

  $("#acceptInvite").addEventListener("click", () => {
    setFlow(5);
    showScreen("chat");
  });

  $("#sendCurrentRestaurant").addEventListener("click", () => {
    $("#restaurantMessage").style.display = "inline-block";
  });

  $("#sendSavedRestaurant").addEventListener("click", () => {
    const saved = state.saved[0];
    $("#restaurantMessage").innerHTML = `<b>收藏餐厅：${saved}</b><br><span>这家也在我的午饭人设里，下次可以一起试试。</span>`;
  });

  $("#sendMessage").addEventListener("click", () => {
    const value = $("#chatInput").value.trim();
    if (!value) return;
    const node = document.createElement("div");
    node.className = "bubble mine";
    node.textContent = value;
    $("#chatThread").appendChild(node);
    $("#chatInput").value = "";
  });

  $("#meetNow").addEventListener("click", () => {
    setFlow(8);
    showScreen("review");
  });

  $("#finishReview").addEventListener("click", () => {
    setFlow(9);
    $("#doneText").textContent = "已完成午餐闭环，评价会进入推荐逻辑，并优化下一次匹配。";
  });
}

function init() {
  $("#home").classList.add("menu-open");
  renderRestaurant();
  renderBuddy();
  renderSaved();
  initEvents();
  showScreen("home");
}

init();
