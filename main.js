// babuuu. ソーシャルギフト特集(会社のみんなで贈る)
(function () {
  'use strict';

  var ITEM_BASE = 'https://item.rakuten.co.jp/babuuu/';
  var GIFT_QUERY = '/?gift=social'; // ソーシャルギフト購入への導線
  var CAMPAIGN_END = new Date('2027-01-06T09:59:00+09:00');

  // お祝いの種類: birth=出産祝い / one=1歳のお祝い / bday=お誕生日
  var SCENE_LABEL = { birth: '出産祝い', one: '1歳', bday: '誕生日' };

  // 価格帯ごとの商品。いずれも isSocialGift:true を確認済み(2026/12/16)。
  // 価格は表示しない(変動するため)。見出しの「◯円前後」に収まるものだけを入れる(12/16時点の税込価格をコメントに)
  var ITEMS = {
    4000: [
      { id: 'goods-01916', who: '何枚あってもうれしい', name: '6重ガーゼバスタオル 大判3枚セット', scenes: ['birth'] }, // 3,240
      { id: 'swimava-001', who: 'お風呂の時間が楽しく', name: 'スイマーバ うきわ首リング', scenes: ['birth'] }, // 3,520
      { id: 'bgoods-00140', who: 'おふろでぷかぷか', name: 'スイマーバ タミリング キャンディベア', scenes: ['birth'] }, // 2,970
      { id: 'bgoods-00216', who: '哺乳びんをレンジで除菌', name: 'コンビ 除菌じょーず', scenes: ['birth'] }, // 2,950
      { id: 'bgoods-00418', who: '離乳食がはじまったら', name: 'コンビ パクッ！を楽しく さんかく食器セット', scenes: ['one'] }, // 3,480
      { id: 'bgoods-00283', who: 'コップ飲みの練習に', name: 'リッチェル ピーナッツ おでかけストローマグセット', scenes: ['one', 'bday'] }, // 3,630
      { id: 'bgoods-00107', who: '寒い日の沐浴に', name: 'リッチェル ひんやりしないおふろマット', scenes: ['birth'] }, // 4,380
      { id: 'bgoods-00108', who: 'おすわりの頃のお風呂に', name: 'リッチェル ひんやりしないおふろチェア', scenes: ['birth', 'one'] }, // 4,980
      { id: 'bgoods-00149', who: 'たくさんあると助かる', name: 'グーン 肌にやさしいおしりふき 70枚×40パック', scenes: ['birth'] }, // 4,570
      { id: 'bgoods-00111', who: 'お食事デビューに', name: 'リッチェル ピーナッツ コレクション お食事セット', scenes: ['one', 'bday'] } // 5,280
    
    ],
    10000: [
      { id: 'bgoods-00120', who: 'ごきげんな時間に', name: 'リッチェル バウンシングシート N', scenes: ['birth'] }, // 11,000
      { id: 'bgoods-00116', who: 'テーブルでいっしょに', name: 'リッチェル ベビーチェア フィージー R', scenes: ['one'] }, // 8,999
      { id: 'bgoods-00080', who: '歩きはじめたら', name: '日本育児 おくだけとおせんぼ S', scenes: ['one'] }, // 9,870
      { id: 'bgoods-00262', who: '3歳のお誕生日に', name: 'グレコ ジュニアプラス ネクスト', scenes: ['bday'] } // 9,670
    ],
    15000: [
      { id: 'bgoods-00047', who: '授乳の時間をらくに', name: 'エルゴベビー ナチュラルカーブ ナーシングピロー', scenes: ['birth'] }, // 13,200
      { id: 'bgoods-00468', who: '哺乳びんの消毒に', name: 'コンビ 除菌じょーず スチーム除菌乾燥器', scenes: ['birth'] }, // 14,850
      { id: 'bgoods-00247', who: 'ねんねもおすわりも', name: 'カトージ スイングハイローラック ピッコロ', scenes: ['birth'] }, // 16,500
      { id: 'bgoods-00461', who: '家族の食卓に', name: 'カトージ 木製ハイチェア スワルン', scenes: ['one', 'bday'] } // 12,800
    ],
    20000: [
      { id: 'bgoods-00186', who: '長く使える木のイス', name: '大和屋 すくすくチェア スリム J', scenes: ['one', 'bday'] }, // 17,930
      { id: 'bgoods-00187', who: '大人になるまで使える', name: '大和屋 すくすくチェア GL', scenes: ['one', 'bday'] }, // 19,800
      { id: 'bgoods-00208', who: 'お出かけがかるく', name: 'アップリカ マジカルエアー クッション AD', scenes: ['one', 'bday'] }, // 19,999
      { id: 'bgoods-00011', who: '3歳からのお出かけに', name: 'アップリカ ライドクルー AB', scenes: ['bday'] } // 18,700
    ],
    30000: [
      { id: 'bgoods-00259', who: '生後1か月から使える', name: 'アップリカ カルーンエアー AD', scenes: ['birth'] }, // 29,280
      { id: 'bgoods-00007', who: '新生児から使える', name: 'アップリカ ラクリス AB 抱っこ紐', scenes: ['birth'] }, // 32,780
      { id: 'bgoods-00312', who: '軽くて押しやすい', name: 'アップリカ ヴィット AB ベビーカー', scenes: ['birth', 'one'] }, // 32,890
      { id: 'bgoods-00353', who: '1歳からのお出かけに', name: 'コンビ オートN B型ベビーカー', scenes: ['one', 'bday'] } // 29,900
    ],
    40000: [
      { id: 'bgoods-00316', who: 'ずっと使える抱っこ紐', name: 'エルゴベビー オムニ デラックスメッシュ', scenes: ['birth'] }, // 36,850
      { id: 'bgoods-00437', who: '軽くて肩がらく', name: 'エアバギー ベビーキャリア テンポ', scenes: ['birth'] }, // 38,500
      { id: 'bgoods-00300', who: 'ゆらゆらでねんね', name: 'アップリカ ユラリズム オート ライト', scenes: ['birth'] }, // 42,000
      { id: 'bgoods-00029', who: '12歳頃まで使える', name: 'コンビ ジョイトリップ アドバンス プラス', scenes: ['one', 'bday'] } // 38,600
    ]
  };
  var TIERS = [4000, 10000, 15000, 20000, 30000, 40000];
  var TIER_LABEL = {
    4000: '3,000円〜5,000円台のギフトを見る', 10000: '1万円前後のギフトを見る',
    15000: '1万5,000円前後のギフトを見る', 20000: '2万円前後のギフトを見る', 30000: '3万円前後のギフトを見る', 40000: '4万円前後のギフトを見る'
  };

  // スマホで流す会話(会社のみんなから／ひとりから)
  var CHATS = [
    { to: 'みさき', say: 'ご出産おめでとう！<br>落ち着いたら使ってね', img: 'g1916-main', reply: 'ありがとう！住所まだ言ってなかったのに' },
    { to: '佐藤さん', say: 'ご出産おめでとうございます！<br>営業部のみんなより', img: 'bgoods-00316', reply: 'みんなありがとう！さっそく使います' },
    { to: '高橋さん', say: 'ゆいちゃん1歳おめでとう！<br>総務部一同より', img: 'bgoods-00187', reply: 'うれしい！ずっと気になってたイス' },
    { to: '田中さん', say: 'お子さんのお誕生日に<br>チームのみんなから', img: 'bgoods-00208', reply: 'お出かけが楽しみ！ありがとう' }
  ];

  var TIMING = { typing: 900, gift: 900, reply: 1100, hold: 2800 };
  var DAY_MS = 86400000;
  var HOUR_MS = 3600000;
  var MINUTE_MS = 60000;
  var SECOND_MS = 1000;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html) node.innerHTML = html;
    return node;
  }

  function yen(n) { return n.toLocaleString('ja-JP'); }

  function card(item) {
    var a = el('a', 'card reveal');
    a.href = ITEM_BASE + item.id + GIFT_QUERY;
    a.setAttribute('data-scenes', item.scenes.join(' '));
    a.innerHTML =
      '<div class="card__img"><img src="images/' + item.id + '.jpg" alt="' + item.name + '" width="640" height="640" loading="lazy"></div>' +
      '<p class="card__tags">' + item.scenes.map(function (k) { return '<span>' + SCENE_LABEL[k] + '</span>'; }).join('') + '</p>' +
      '<p class="card__who">' + item.who + '</p>' +
      '<p class="card__name">' + item.name + '</p>';
    return a;
  }

  function renderAll() {
    TIERS.forEach(function (t) {
      var grid = document.querySelector('[data-tier="' + t + '"]');
      if (!grid) return;
      var items = ITEMS[t] || [];
      if (!items.length) { grid.closest('.tier').hidden = true; return; } // 商品のない価格帯は見出しごと出さない
      items.forEach(function (item) { grid.appendChild(card(item)); });
    });
  }

  // お祝いの種類でしぼる(「すべて」で解除)
  function startFilter() {
    var buttons = document.querySelectorAll('.filter button');
    function apply(scene) {
      buttons.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-scene') === scene); });
      document.querySelectorAll('.tier').forEach(function (tier) {
        var shown = 0;
        tier.querySelectorAll('.card').forEach(function (c) {
          var hit = scene === 'all' || c.getAttribute('data-scenes').split(' ').indexOf(scene) !== -1;
          c.hidden = !hit;
          if (hit) { shown += 1; c.classList.add('in'); }
        });
        tier.hidden = shown === 0;
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-scene')); });
    });
  }

  // 人数×ひとりの金額 → 予算と、見に行く価格帯
  function startCalc() {
    var total = document.getElementById('calcTotal');
    var go = document.getElementById('calcGo');
    var who = document.getElementById('calcWho');
    var value = { people: 5, each: 1000 };
    function tierFor(sum) {
      var best = TIERS[0];
      TIERS.forEach(function (t) {
        if (Math.abs(Math.log(sum / t)) < Math.abs(Math.log(sum / best))) best = t;
      });
      return best;
    }
    function update() {
      var sum = value.people * value.each;
      var t = tierFor(sum);
      total.textContent = yen(sum);
      who.textContent = value.people === 1 ? 'ひとりで' : 'みんなで';
      go.href = '#t' + t;
      go.textContent = TIER_LABEL[t];
    }
    document.querySelectorAll('[data-calc]').forEach(function (group) {
      var key = group.getAttribute('data-calc');
      group.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          group.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
          value[key] = Number(b.getAttribute('data-v'));
          update();
        });
      });
    });
    update();
  }

  function giftBubble(c) {
    return el('div', 'msg-gift',
      '<img src="images/' + c.img + '.jpg" alt="">' +
      '<p>ギフトが届きました</p><span>ギフトを受け取る</span>');
  }

  function startChat() {
    var chat = document.getElementById('chat');
    var name = document.getElementById('chatName');
    if (!chat) return;
    var index = 0;

    if (reduceMotion) {
      chat.appendChild(el('div', 'msg msg-me', CHATS[0].say));
      chat.appendChild(giftBubble(CHATS[0]));
      chat.appendChild(el('div', 'msg msg-you', CHATS[0].reply));
      return;
    }

    function play() {
      var c = CHATS[index];
      index = (index + 1) % CHATS.length;
      chat.innerHTML = '';
      name.textContent = c.to;
      var typing = el('div', 'typing', '<i></i><i></i><i></i>');
      chat.appendChild(typing);
      setTimeout(function () {
        chat.removeChild(typing);
        chat.appendChild(el('div', 'msg msg-me', c.say));
      }, TIMING.typing);
      setTimeout(function () { chat.appendChild(giftBubble(c)); }, TIMING.typing + TIMING.gift);
      setTimeout(function () { chat.appendChild(el('div', 'msg msg-you', c.reply)); },
        TIMING.typing + TIMING.gift + TIMING.reply);
      setTimeout(play, TIMING.typing + TIMING.gift + TIMING.reply + TIMING.hold);
    }
    play();
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function countdownHtml(remain) {
    var days = Math.floor(remain / DAY_MS);
    var hours = Math.floor((remain % DAY_MS) / HOUR_MS);
    var minutes = Math.floor((remain % HOUR_MS) / MINUTE_MS);
    var seconds = Math.floor((remain % MINUTE_MS) / SECOND_MS);
    return '<span class="cd-label">終了まで</span>' +
      (days > 0 ? '<b>' + days + '</b>日' : '') +
      '<b>' + pad(hours) + '</b>時間<b>' + pad(minutes) + '</b>分<b>' + pad(seconds) + '</b>秒';
  }

  function startCountdown() {
    var nodes = document.querySelectorAll('[data-cd]');
    var timer;
    function tick() {
      var remain = CAMPAIGN_END - new Date();
      if (remain <= 0) {
        nodes.forEach(function (n) { n.innerHTML = ''; });
        clearInterval(timer);
        return;
      }
      var html = countdownHtml(remain);
      nodes.forEach(function (n) { n.innerHTML = html; });
    }
    tick();
    timer = setInterval(tick, SECOND_MS);
  }

  function startReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function startFloatCta() {
    var cta = document.getElementById('floatCta');
    var fv = document.querySelector('.fv');
    var foot = document.querySelector('.foot');
    function update() {
      var pastFv = window.scrollY > fv.offsetTop + fv.offsetHeight * 0.5;
      var atFoot = foot.getBoundingClientRect().top < window.innerHeight;
      cta.classList.toggle('show', pastFv && !atFoot);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  renderAll();
  startFilter();
  startCalc();
  startChat();
  startCountdown();
  startReveal();
  startFloatCta();
})();
