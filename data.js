// ゲームの基本データ（名前や威力は後から自由に変更できます）

const GAME_DATA = {
  // 主人公の初期設定（男女別）
  heroPresets: {
    male: { hp: 120, maxHp: 120, mp: 50, maxMp: 50, atk: 22, icon: "🗡️" },
    female: { hp: 100, maxHp: 100, mp: 70, maxMp: 70, atk: 18, icon: "🔮" }
  },

  // 王道スキル（コマンド「スキル」で使う技）
  skills: [
    { id: "slash", name: "烈風斬", mp: 8, power: 1.5, type: "human", desc: "鋭い剣撃で敵を斬り裂く" },
    { id: "heal", name: "応急治癒", mp: 10, power: -45, type: "heal", desc: "味方全体のHPを少し回復する" }
  ],

  // 主人公の固有技能（コマンド「技能」の初期枠）
  innateArts: [
    { id: "analyze", name: "魂の解析", mp: 3, type: "analyze", desc: "敵のHP・弱点・奪える技能を見抜く" },
    { id: "rewind", name: "時間逆行", mp: 15, type: "rewind", desc: "時間を巻き戻し2回連続行動する（チェイン始動）" }
  ],

  // 強敵から魂を奪って覚える技能データベース
  stolenArtsDB: {
    hellfire: { id: "hellfire", name: "【奪】呪炎撃", mp: 12, power: 2.2, type: "demon", desc: "魔族から奪った黒炎の技。人間技と繋ぐとチェイン！" },
    shadowbind: { id: "shadowbind", name: "【奪】影縫い断罪", mp: 16, power: 2.8, type: "demon", desc: "魔将から奪った闇の奥義。強烈な一撃を与える" }
  },

  // 第1章の敵データ（中ボス＆大ボス）
  enemies: {
    scout: {
      id: "scout",
      name: "魔族の斥候・バルグ",
      icon: "👹",
      hp: 110,
      maxHp: 110,
      atk: 16,
      weak: "人間技（烈風斬など）",
      stealArtId: "hellfire",
      allyData: { name: "バルグ", hp: 95, maxHp: 95, mp: 30, maxMp: 30, atk: 18, icon: "👹", skillName: "呪炎撃" }
    },
    boss1: {
      id: "boss1",
      name: "第1章ボス・魔将ゼノス",
      icon: "👿",
      hp: 240,
      maxHp: 240,
      atk: 26,
      weak: "ユニゾンチェイン（魔族技→人間技の連続攻撃）",
      stealArtId: "shadowbind",
      allyData: { name: "ゼノス", hp: 160, maxHp: 160, mp: 50, maxMp: 50, atk: 28, icon: "👿", skillName: "影縫い断罪" }
    }
  }
};
