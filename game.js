let state = {
  gender: "male", party: [], stolenArts: [], pos: { x: 1, y: 8 },
  defeated: { scout: false, boss1: false }, currentEnemy: null,
  extraActions: 0, lastActionType: null, isBusy: false
};

function selectGender(g) {
  state.gender = g;
  document.getElementById("btn-male").classList.toggle("selected", g === "male");
  document.getElementById("btn-female").classList.toggle("selected", g === "female");
}

function startGame() {
  const name = document.getElementById("input-name").value.trim() || "カイン";
  const p = GAME_DATA.heroPresets[state.gender];
  state.party = [{ name, isHero: true, hp: p.hp, maxHp: p.maxHp, mp: p.mp, maxMp: p.maxMp, atk: p.atk, icon: p.icon }];
  state.pos = { ...STORY_CH1.startPos };
  showScreen("screen-map");
  drawMap();
  updateStatusBar();
  showMessage(STORY_CH1.prologueLines.join("\n"));
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function drawMap() {
  const ctx = document.getElementById("map-canvas").getContext("2d");
  ctx.clearRect(0, 0, 320, 320);
  ctx.font = "20px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const c = STORY_CH1.mapGrid[y][x];
      ctx.fillStyle = c === 1 ? "#0d1f0d" : "#2d4c2d";
      ctx.fillRect(x * 32, y * 32, 32, 32);
      if (c === 1) ctx.fillText("🌲", x * 32 + 16, y * 32 + 16);
      if (c === 2) ctx.fillText("⛲", x * 32 + 16, y * 32 + 16);
      if (c === 3 && !state.defeated.scout) ctx.fillText("👹", x * 32 + 16, y * 32 + 16);
      if (c === 4 && !state.defeated.boss1) ctx.fillText("👿", x * 32 + 16, y * 32 + 16);
    }
  }
  ctx.fillText(state.party.icon, state.pos.x * 32 + 16, state.pos.y * 32 + 16);
}

function updateStatusBar() {
  const h = state.party;
  document.getElementById("status-bar").textContent = `${h.name} HP:${h.hp}/${h.maxHp} MP:${h.mp}/${h.maxMp} | 仲間:${state.party.length}/3人`;
}

function movePlayer(dx, dy) {
  if (!document.getElementById("message-box").classList.contains("hidden")) return;
  const nx = state.pos.x + dx, ny = state.pos.y + dy;
  if (nx < 0 || nx >= 10 || ny < 0 || ny >= 10) return;
  const c = STORY_CH1.mapGrid[ny][nx];
  if (c === 1) return;
  state.pos = { x: nx, y: ny };
  drawMap();
  if (c === 2) {
    state.party.forEach(p => { p.hp = p.maxHp; p.mp = p.maxMp; });
    updateStatusBar(); showMessage(STORY_CH1.texts.fountain);
  } else if (c === 3 && !state.defeated.scout) {
    showMessage(STORY_CH1.texts.scoutEncounter, [{ label: "戦闘開始！", action: () => startBattle("scout") }]);
  } else if (c === 4 && !state.defeated.boss1) {
    showMessage(STORY_CH1.texts.boss1Encounter, [{ label: "決戦開始！", action: () => startBattle("boss1") }]);
  }
}

function interact() { if (!document.getElementById("message-box").classList.contains("hidden")) closeMessage(); }

function openPartyMenu() {
  const m = state.party.map(p => `${p.icon}${p.name}(HP:${p.hp}/${p.maxHp})`).join(" / ");
  const a = state.stolenArts.length > 0 ? state.stolenArts.map(x => x.name).join("・") : "なし";
  showMessage(`【パーティ】${m}\n【奪った技能】${a}`);
}

function showMessage(text, choices = []) {
  document.getElementById("message-text").innerText = text;
  const cBox = document.getElementById("choice-box"); cBox.innerHTML = "";
  const list = choices.length ? choices : [{ label: "閉じる", action: () => {} }];
  list.forEach(c => {
    const b = document.createElement("button"); b.textContent = c.label;
    b.onclick = () => { closeMessage(); c.action(); }; cBox.appendChild(b);
  });
  document.getElementById("message-box").classList.remove("hidden");
}

function closeMessage() { document.getElementById("message-box").classList.add("hidden"); }

function startBattle(key) {
  state.currentEnemy = JSON.parse(JSON.stringify(GAME_DATA.enemies[key]));
  state.extraActions = 0; state.lastActionType = null; state.isBusy = false;
  document.getElementById("enemy-info").classList.add("hidden");
  document.getElementById("battle-sub-menu").classList.add("hidden");
  document.getElementById("battle-log").innerHTML = "";
  showScreen("screen-battle"); updateBattleUI();
  logBattle(`${state.currentEnemy.name} が立ちはだかった！`);
}

function updateBattleUI() {
  const e = state.currentEnemy;
  document.getElementById("enemy-name").textContent = `${e.name} (HP:${Math.max(0, e.hp)}/${e.maxHp})`;
  document.getElementById("enemy-hp-fill").style.width = `${Math.max(0, (e.hp / e.maxHp) * 100)}%`;
  document.getElementById("enemy-visual").textContent = e.icon;
  const pArea = document.getElementById("party-area"); pArea.innerHTML = "";
  state.party.forEach(p => {
    pArea.innerHTML += `<div class="party-card"><b>${p.icon}${p.name}</b><br>HP:${p.hp}/${p.maxHp}<br>MP:${p.mp}/${p.maxMp}</div>`;
  });
}

function logBattle(msg) {
  const l = document.getElementById("battle-log");
  l.innerHTML += `<div>${msg}</div>`; l.scrollTop = l.scrollHeight;
}

function cmdAttack() {
  if (state.isBusy) return;
  const h = state.party, dmg = h.atk + Math.floor(Math.random() * 6);
  dealDamage(dmg, `${h.name}の攻撃！ ${dmg}のダメージ！`, "normal");
}

function openSubMenu(mode) {
  if (state.isBusy) return;
  const sub = document.getElementById("battle-sub-menu"); sub.innerHTML = "";
  const list = mode === "skill" ? GAME_DATA.skills : [...GAME_DATA.innateArts, ...state.stolenArts];
  list.forEach(item => {
    const b = document.createElement("button");
    b.textContent = `${item.name} (MP:${item.mp}) - ${item.desc}`;
    b.onclick = () => { sub.classList.add("hidden"); mode === "skill" ? useSkill(item) : useArt(item); };
    sub.appendChild(b);
  });
  const back = document.createElement("button"); back.textContent = "← 戻る";
  back.onclick = () => sub.classList.add("hidden"); sub.appendChild(back);
  sub.classList.remove("hidden");
}

function useSkill(sk) {
  const h = state.party;
  if (h.mp < sk.mp) { logBattle("MPが足りない！"); return; }
  h.mp -= sk.mp;
  if (sk.type === "heal") {
    const v = Math.abs(sk.power);
    state.party.forEach(p => p.hp = Math.min(p.maxHp, p.hp + v));
    updateBattleUI(); logBattle(`${h.name}の${sk.name}！HPが${v}回復！`); finishTurn("heal");
  } else {
    const dmg = Math.floor(h.atk * sk.power);
    dealDamage(dmg, `${h.name}の${sk.name}！ ${dmg}のダメージ！`, sk.type);
  }
}

function useArt(art) {
  const h = state.party, e = state.currentEnemy;
  if (h.mp < art.mp) { logBattle("MPが足りない！"); return; }
  h.mp -= art.mp;
  if (art.type === "analyze") {
    const info = document.getElementById("enemy-info");
    info.textContent = `【解析】攻撃:${e.atk} / 弱点:${e.weak} / 奪える技能:${GAME_DATA.stolenArtsDB[e.stealArtId].name}`;
    info.classList.remove("hidden"); updateBattleUI();
    logBattle(`${h.name}は魂を解析した！`); finishTurn("analyze");
  } else if (art.type === "rewind") {
    state.extraActions = 2; h.hp = Math.min(h.maxHp, h.hp + 15); updateBattleUI();
    logBattle(`⏳【時間逆行】発動！2回連続行動が可能になった！`);
  } else {
    const dmg = Math.floor(h.atk * art.power);
    dealDamage(dmg, `${h.name}の${art.name}！ ${dmg}のダメージ！`, art.type);
  }
}

function dealDamage(dmg, text, type) {
  state.currentEnemy.hp -= dmg; logBattle(text);
  if (state.lastActionType === "demon" && type === "human") {
    const cDmg = Math.floor(state.party.atk * 2.5);
    state.currentEnemy.hp -= cDmg;
    logBattle(`⚡【ユニゾンチェイン発動！】追加で ${cDmg} の特大ダメージ！！`);
  }
  updateBattleUI();
  if (state.currentEnemy.hp <= 0) { winBattle(); return; }
  finishTurn(type);
}

function finishTurn(type) {
  state.lastActionType = type;
  if (state.extraActions > 1) { state.extraActions--; logBattle(`▶ 時間逆行：あと1回動ける！`); return; }
  state.extraActions = 0; state.isBusy = true;
  setTimeout(() => {
    for (let i = 1; i < state.party.length; i++) {
      const a = state.party[i]; state.currentEnemy.hp -= a.atk;
      logBattle(`${a.name}の追撃（${a.skillName}）！ ${a.atk}のダメージ！`);
      if (state.currentEnemy.hp <= 0) { updateBattleUI(); winBattle(); return; }
    }
    enemyTurn();
  }, 500);
}

function cmdCapture() {
  if (state.isBusy) return;
  const e = state.currentEnemy;
  if (e.hp > e.maxHp * 0.4) { logBattle(`まだ魂が強すぎる！（HPを40%以下にしよう）`); return; }
  if (state.party.length >= 3) { logBattle(`パーティが満員（最大3人）だ！`); return; }
  logBattle(`✨ 捕獲成功！ ${e.allyData.name} が味方になった！`);
  state.party.push({ ...e.allyData }); state.defeated[e.id] = true;
  setTimeout(() => endBattle(), 900);
}

function enemyTurn() {
  const e = state.currentEnemy, t = state.party[Math.floor(Math.random() * state.party.length)];
  const dmg = Math.max(1, e.atk - Math.floor(Math.random() * 4));
  t.hp = Math.max(0, t.hp - dmg); logBattle(`${e.name}の攻撃！ ${t.name}に ${dmg} のダメージ！`);
  updateBattleUI();
  if (state.party.hp <= 0) {
    logBattle(`主人公は倒れた……しかし【時間逆行】で戦闘前に巻き戻った！`);
    state.party.forEach(p => { p.hp = p.maxHp; p.mp = p.maxMp; });
    setTimeout(() => endBattle(), 1400);
  } else { state.isBusy = false; }
}

function winBattle() {
  const e = state.currentEnemy; state.defeated[e.id] = true;
  const art = GAME_DATA.stolenArtsDB[e.stealArtId];
  const msg = e.id === "scout" ? STORY_CH1.texts.scoutWinChoice : STORY_CH1.texts.boss1WinChoice;
  setTimeout(() => {
    endBattle();
    const choices = [{
      label: `魂を奪う（技能「${art.name}」習得）`,
      action: () => {
        if (!state.stolenArts.some(a => a.id === art.id)) state.stolenArts.push(art);
        afterChoice(e.id, `${e.name}の魂を奪い、【${art.name}】を習得した！`);
      }
    }];
    if (state.party.length < 3) {
      choices.push({
        label: `味方にする（${e.allyData.name}加入）`,
        action: () => { state.party.push({ ...e.allyData }); afterChoice(e.id, `${e.allyData.name}を味方にした！`); }
      });
    }
    showMessage(msg, choices);
  }, 700);
}

function afterChoice(id, res) {
  updateStatusBar();
  showMessage(id === "boss1" ? `${res}\n\n${STORY_CH1.texts.chapterClear}` : res);
}

function endBattle() { showScreen("screen-map"); drawMap(); updateStatusBar(); }
