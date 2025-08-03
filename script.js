const loading = document.querySelector('#loading');
window.addEventListener('load', () => {
    loading.classList.add('loaded');
});

const menu = document.querySelector('#menu-list');

const lists =
[
  {
    img:'カメレオン.jpeg',
    name:'カメレオン',
    setumei:'1F入口すぐ'
  },
  {
    img:'コモドドラゴン.jpeg',
    name:'コモドドラゴン',
    setumei:'1F水道近く'
  },
  {
    img:'アオジタトカゲ.jpeg',
    name:'アオジタトカゲ',
    setumei:'1F中間'
  },
    {
    img:'アオダイショウ.jpeg',
    name:'アオダイショウ',
    setumei:'1F中庭'
  },
    {
    img:'イグアナ.jpeg',
    name:'イグアナ',
    setumei:'1F中庭'
  },
    {
    img:'カミツキガメ.jpeg',
    name:'カミツキガメ',
    setumei:'1F中庭'
  },
    {
    img:'キューバワニ.jpeg',
    name:'キューバワニ',
    setumei:'1F階段下'
  },
    {
    img:'グリーンパイソン.jpeg',
    name:'グリーンパイソン',
    setumei:'2F階段上'
  },
    {
    img:'コブラ.jpeg',
    name:'コブラ',
    setumei:'2F餌売り場横'
  },
    {
    img:'サイドワインダー.jpeg',
    name:'サイドワインダー',
    setumei:'2F休憩スペース付近'
  },
    {
    img:'シャムワニ.jpeg',
    name:'シャムワニ',
    setumei:'2F階段下'
  },
    {
    img:'ツノトカゲ.jpeg',
    name:'ツノトカゲ',
    setumei:'3F階段上'
  },
    {
    img:'ニホンイシガメ.jpeg',
    name:'ニホンイシガメ',
    setumei:'3F水道横'
  },
    {
    img:'バシリスク.jpeg',
    name:'バシリスク',
    setumei:'3Fふれあいコーナー'
  },
  {
    img:'ヒョウモントカゲモドキ.jpeg',
    name:'ヒョウモントカゲモドキ',
    setumei:'3Fふれあいコーナー'
  },
  {
    img:'フトアゴヒゲトカゲ.jpeg',
    name:'フトアゴヒゲトカゲ',
    setumei:'3Fふれあいコーナー'
  },
  {
    img:'マタマタ.jpeg',
    name:'マタマタ',
    setumei:'3Fお手洗い横'
  },
  {
    img:'キングスネーク.jpeg',
    name:'キングスネーク',
    setumei:'3F出口付近'
  },
];

for(let i = 0; i < lists.length; i++)
{
  const {name, img, setumei} = lists[i];
  const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${setumei}</p></div>`;
  menu.insertAdjacentHTML('beforeend', content);

  console.log(`種類・場所: ${name}`);
}

const newsList = [
  {
    title: '新しい爬虫類「ガラパゴスゾウカメ」を展示開始！',
    desc: '1Fの中庭にて、迫力満点のガラパゴスゾウカメが仲間入りしました！！',
    img: '迫力満点.jpeg'
  },
  {
    title: '夏の夜間展示スタート！',
    desc: '7月〜8月の毎週土曜日は21:00まで営業！ライトアップされた爬虫類たちを楽しめます！',
    img: '夜の爬虫類観察.jpeg'
  },
  {
    title: 'コモドドラゴンの赤ちゃん、ふれあい開始！',
    desc: '3Fふれあいコーナーにコモドドラゴンの赤ちゃんが仲間入り！',
    img: 'コモド親子.jpeg'
  },
  {
    title: '専売グッズの予約開始！',
    desc: '9月に販売開始予定の爬虫類グッズの予約が開始されました。',
    img: 'グッズ.jpeg'
  }
];

const newsContainer = document.querySelector('#news-list');

for (let i = 0; i < newsList.length; i++) {
  const { title, desc, img } = newsList[i];
  const content = `<div class="news-card"><img src="img/${img}" alt="${title}" class="news-img"><div class="news-text"><h3 class="news-title">${title}</h3><p class="news-desc">${desc}</p></div></div>`;
  newsContainer.insertAdjacentHTML('beforeend', content);
}

  console.log(`種類・場所: ${title}${desc}`);