const breads = {
  croissant: {
    name: "クロワッサン",
    description: "バター香る、サクサク食感のクロワッサン。"
  },
  melonpan: {
    name: "メロンパン",
    description: "ふわふわ生地と甘いクッキー生地が魅力。"
  },
  "curry-pan": {
    name: "カレーパン",
    description: "スパイスの香りが楽しめる人気の揚げパン。"
  },
  shokupan: {
    name: "食パン",
    description: "毎朝食べたい、もっちり食感の食パン。"
  },
  baguette: {
    name: "バゲット",
    description: "香ばしく、噛むほどに小麦の味わいが広がります。"
  },
  "chocolate-pan": {
    name: "チョコパン",
    description: "とろけるチョコがたっぷり入った甘いパン。"
  }
};

const shops = [
  {
    name: "Bakery Sunny",
    prefecture: "東京都",
    area: "渋谷区",
    breads: ["croissant", "shokupan"],
    description: "焼きたての食パンとクロワッサンが人気。"
  },
  {
    name: "Pain March",
    prefecture: "東京都",
    area: "世田谷区",
    breads: ["croissant", "melonpan", "baguette"],
    description: "季節のデニッシュを楽しめるベーカリー。"
  },
  {
    name: "麦のパン屋",
    prefecture: "神奈川県",
    area: "横浜市",
    breads: ["curry-pan", "shokupan", "chocolate-pan"],
    description: "国産小麦にこだわった街のパン屋さん。"
  },
  {
    name: "ひだまりベーカリー",
    prefecture: "埼玉県",
    area: "川口市",
    breads: ["melonpan", "curry-pan"],
    description: "おやつパンが充実した、親しみやすいお店。"
  }
];

const params = new URLSearchParams(window.location.search);
const breadId = params.get("bread") || "croissant";
const bread = breads[breadId];

const title = document.getElementById("bread-title");
const description = document.getElementById("bread-description");
const prefectureSelect = document.getElementById("prefecture");
const areaSelect = document.getElementById("area");
const shopList = document.getElementById("shop-list");
const resultCount = document.getElementById("result-count");

title.textContent = bread.name;
description.textContent = bread.description;

function showShops() {
  const prefecture = prefectureSelect.value;
  const area = areaSelect.value;

  const filteredShops = shops.filter(function (shop) {
    return (
      shop.breads.includes(breadId) &&
      (prefecture === "" || shop.prefecture === prefecture) &&
      (area === "" || shop.area === area)
    );
  });

  resultCount.textContent = filteredShops.length + "件のお店が見つかりました";

  shopList.innerHTML = "";

  if (filteredShops.length === 0) {
    shopList.innerHTML = "<p>条件に合うお店は見つかりませんでした。</p>";
    return;
  }

  filteredShops.forEach(function (shop) {
    shopList.innerHTML += `
      <article class="shop-result-card">
        <h3>${shop.name}</h3>
        <p class="shop-location">${shop.prefecture} ${shop.area}</p>
        <p>${shop.description}</p>
        <button>お店の詳細を見る</button>
      </article>
    `;
  });
}

prefectureSelect.addEventListener("change", showShops);
areaSelect.addEventListener("change", showShops);

showShops();