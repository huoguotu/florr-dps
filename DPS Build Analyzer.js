// 全局变量
let petalhealth, reload, summoner, luck, poison, dup, rot, tp, T, ed, ea, is_flower, dis, mdl, udl, dl, qdl, ugl, gl, qgl, poisond, mtri, utri, tri;
// v3.0.0 属性系统：当前花瓣的伤害/抗伤属性与生物属性对应的倍率
let mobBodyType = "Normal", mobAtkType = "Normal", dmgMult = 1, takenMult = 1, poMult = 1, dodgeMult = 1;

const ph_buff = {"-": 1, "C": 1.15, "Un": 1.15**2, "R": 1.15**3, "E": 1.15**4, "L": 1.15**5, "M": 1.15**6, "U": 1.15**7, "S": 1.15**8, "Et": 1.15**10};
const ph_tp = {"-": 0, "C": 2, "Un": 6, "R": 12, "E": 20, "L": 30, "M": 42, "U": 56, "S": 72, "Et": 90};
const reload_buff = {"-": 1, "C": 0.9, "Un": 0.9**2, "R": 0.9**3, "E": 0.9**4, "L": 0.9**4*0.8, "M": 0.9**4*0.8**2, "U": 0.9**4*0.8**3, "S": 0.9**4*0.8**4, "Et": 0.9**4*0.8**4*0.7};
const reload_tp = {"-": 0, "C": 2, "Un": 8, "R": 18, "E": 30, "L": 46, "M": 66, "U": 90, "S": 118, "Et": 150};
const summoner_buff = {"-": 1, "C": 1.15, "Un": 1.15**2, "R": 1.15**3, "E": 1.15**4, "L": 1.15**5, "M": 1.15**6, "U": 1.15**7, "S": 1.15**8, "Et": 1.15**10};
const summoner_tp = {"-": 0, "C": 2, "Un": 7, "R": 15, "E": 26, "L": 40, "M": 57, "U": 77, "S": 100, "Et": 126};
const luck_buff = {"-": 0, "C": 0.1, "Un": 0.25, "R": 0.45, "E": 0.7, "L": 1, "M": 1.35, "U": 1.75, "S": 2.2, "Et": 2.7};
const luck_tp = {"-": 0, "C": 2, "Un": 5, "R": 9, "E": 14, "L": 20, "M": 27, "U": 35, "S": 44, "Et": 54};
const poison_buff = {"-": 1, "C": 1.0625, "Un": 1.125, "R(3)": 1.1875, "R(4)": 1.25, "R(5)": 1.3125, "R(6)": 1.375, "R(7)": 1.4375, "R(8)": 1.5, "R(9)": 1.5625};
const poison_tp = {"-": 0, "C": 1, "Un": 3, "R(3)": 6, "R(4)": 9, "R(5)": 12, "R(6)": 15, "R(7)": 18, "R(8)": 21, "R(9)": 24};
const cpoison_buff = {"-": 1, "S": 1.2};
const cpoison_tp = {"-": 0, "S": 15};
const dup_buff = {"-": 0, "L": 1, "U": 2, "S": 3, "Et": 3};
const dup_tp = {"-": 0, "L": 10, "U": 30, "S": 60, "Et": 100};
const rot_buff = {"-": 0, "C": 0.6, "Un": 1.2, "R": 1.8, "E": 2.4, "L": 3};
const rot_tp = {"-": 0, "C": 1, "Un": 3, "R": 6, "E": 10, "L": 15};
const health_tp = {"-": 0, "C": 2, "Un": 7, "R": 15, "E": 26, "L": 40, "M": 57, "U": 77, "S": 98, "Et": 120};
const sc_tp = {"-": 0, "L": 10, "M": 30};
const medic_tp = {"-": 0, "C": 2, "Un": 7, "R": 15, "E": 26, "L": 40, "M": 57, "U": 77, "S": 100, "Et": 126};
const ante_tp = {"-": 0, "R": 1, "E": 4, "L": 9};
const reach_tp = {"-": 0, "R": 3, "M": 9, "S": 18};
const loadout_tp = {"-": 0, "C": 3, "Un": 9, "R": 18, "E": 30, "L": 45};
const magnetism_tp = {"-": 0, "M": 15};
const sharp_tp = {"-": 0, "C": 2, "Un": 5, "R": 9, "E": 14, "L": 20, "M": 27, "U": 35, "S": 44};
const bodytox_tp = {"-": 0, "U": 10};

const LOADOUT_TALENT_LEVELS = ["-", "C", "Un", "R", "E", "L"];
const HEALTH_TALENT_LEVELS = ["-", "C", "Un", "R", "E", "L", "M", "U", "S", "Et"];
const POISON_TALENT_LEVELS = ["-", "C", "Un", "R(3)", "R(4)", "R(5)", "R(6)", "R(7)", "R(8)", "R(9)"];
const SHARP_TALENT_LEVELS = ["-", "C", "Un", "R", "E", "L", "M", "U", "S"];

// ============================================================
// v3.0.0 伤害属性 / 抗伤属性
// 伤害属性（6）：Normal / Poison / Lightning / Blunt / Pierce / Soft
// 抗伤属性（4）：Normal / Armored / Tough / Soft
// 表内数值为“伤害属性 → 目标抗伤属性”的倍率（0x→0.5x，0.5x→0.7x，2x→1.3x）
// ============================================================
const DAMAGE_TYPE_NAMES = ["Normal", "Poison", "Lightning", "Blunt", "Pierce", "Soft"];
const BODY_TYPE_NAMES = ["Normal", "Armored", "Tough", "Soft"];

const TYPE_MULT = {
    Normal:    { Normal: 1,   Armored: 1,   Tough: 1,   Soft: 1 },
    Poison:    { Normal: 1,   Armored: 0.7, Tough: 0.7, Soft: 1.3 },
    Lightning: { Normal: 1,   Armored: 1,   Tough: 1,   Soft: 1.3 },
    Blunt:     { Normal: 1,   Armored: 1.3, Tough: 0.7, Soft: 1 },
    Pierce:    { Normal: 1,   Armored: 1,   Tough: 1.3, Soft: 0.7 },
    Soft:      { Normal: 1,   Armored: 0.5, Tough: 0.7, Soft: 1 }
};

// 名称归一化：小写、括号/空格/连字符 → 下划线，去掉首尾多余下划线与数量前缀
// 这样 "Hel Spider" / "Spider-Hel" / "spider_hel" 会落到同一个 key
function normTypeKey(s) {
    return String(s || "").toLowerCase().trim()
        .replace(/\(/g, "_")
        .replace(/\)/g, "")
        .replace(/[\s\-]+/g, "_")
        .replace(/_+/g, "_")
        .replace(/^_+|_+$/g, "")
        .replace(/^\d+/, "");
}

// 花瓣输入别名：菜单/构筑里使用图标显示名，计算时映射到内部缩写
function normalizePetalAlias(s) {
    return String(s || "")
        .replace(/egg\(ant\)/g, "agg")
        .replace(/egg\(beetle\)/g, "bgg")
        .replace(/claw\(pistol\)/g, "pistol")
        .replace(/pistol\(claw\)/g, "pistol");
}
// Pistol Claw 的输入别名统一显示为 pistol（保留稀有度前缀与 _0/_1 后缀）
function canonicalPistolAlias(token) {
    const m = String(token || "").match(/^([musqt]?)(?:claw\(pistol\)|pistol\(claw\))(_[01])?$/i);
    if (!m) return null;
    return (m[1] || "").toLowerCase() + "pistol" + (m[2] || "");
}

// Thorn：全稀有度；输入可带 _0/_1，但计算上不区分
const THORN_DAMAGE = { m: 4860, u: 14580, s: 43740, q: 131220, t: 131220 };
function thornRarityOf(token) {
    const m = String(token || "").toLowerCase().match(/^(?:s)?(m|u|q|t)?thorn(?:_[01])?$/);
    if (!m) return null;
    return m[1] || "s";
}

// Anchor：全稀有度 Blunt / Armored；_0 无第二冷却，_1 追加固定 0.5s，默认等同 _0
const ANCHOR_DAMAGE = { m: 5346, u: 16038, s: 48114, q: 144342, t: 144342 };
const ANCHOR_HEALTH = { m: 15795, u: 47385, s: 142155, q: 426465, t: 426465 };
function anchorInfoOf(token) {
    const m = String(token || "").toLowerCase().match(/^(?:s)?(m|u|q|t)?anchor(?:_([01]))?$/);
    if (!m) return null;
    return { rarity: m[1] || "s", variant: m[2] || "0" };
}

// Cannon：全稀有度 Blunt / Armored；_0 召唤物直接碰撞，_1 子弹，默认 _1
const CANNON_STATS = {
    m: { summonDamage: 729, summonHealth: 72900, bulletDamage: 3888, bulletHealth: 6075 },
    u: { summonDamage: 2187, summonHealth: 218700, bulletDamage: 11664, bulletHealth: 18225 },
    s: { summonDamage: 6561, summonHealth: 656100, bulletDamage: 34992, bulletHealth: 54675 },
    q: { summonDamage: 19683, summonHealth: 1968300, bulletDamage: 104976, bulletHealth: 164025 },
    t: { summonDamage: 19683, summonHealth: 1968300, bulletDamage: 104976, bulletHealth: 164025 }
};
function cannonInfoOf(token) {
    const m = String(token || "").toLowerCase().match(/^(?:s)?(m|u|q|t)?cannon(?:_([01]))?$/);
    if (!m) return null;
    return { rarity: m[1] || "s", variant: m[2] || "1" };
}

// 花瓣：["伤害属性", "抗伤属性"]。未收录的花瓣按 Normal / Normal 处理。
// 后缀定语（Cactus-Magic、Stinger-Blood、Leaf-Dead 等）同时收录两种语序。
const PETAL_TYPES = {
    // Normal
    carrot: ["Normal", "Soft"],
    rock: ["Normal", "Armored"],
    fossil: ["Normal", "Normal"],            // Unique 限定，固定护甲（见 fossilDps）
    crystal: ["Normal", "Normal"],           // 冷却 2.5s，m 2430 / 1215，各档 ×3
    // Poison（本体伤害另算：grapes/iris 本体 soft，pincer 本体 pierce，uranium 只有毒伤）
    grapes: ["Soft", "Normal"],
    iris: ["Soft", "Normal"],
    pincer: ["Pierce", "Normal"],
    privet: ["Poison", "Normal"],            // 纯毒伤，整列吃 Poison 倍率
    uranium: ["Poison", "Normal"],
    // Lightning
    battery: ["Lightning", "Normal"],        // 电伤统一按 Lightning 属性
    laser: ["Lightning", "Normal"],          // 默认 = 电伤（laser_1 同此）
    laser_0: ["Soft", "Normal"],             // laser 本体伤害
    lightning: ["Lightning", "Normal"],
    mjolnir: ["Lightning", "Normal"],
    web_electric: ["Lightning", "Normal"],   // Web-Electric / Web-E / web(electric)
    electric_web: ["Lightning", "Normal"],
    web_e: ["Lightning", "Normal"],
    // Blunt
    anchor: ["Blunt", "Armored"],
    bone: ["Blunt", "Tough"],
    cannon: ["Blunt", "Armored"],
    chip: ["Blunt", "Normal"],
    cog: ["Blunt", "Normal"],
    conch: ["Blunt", "Armored"],
    corn: ["Blunt", "Tough"],
    dice: ["Blunt", "Normal"],
    heavy: ["Blunt", "Armored"],
    pearl: ["Blunt", "Armored"],
    // Pistol Claw：_0 正常攻击一帧一判（Armored）；_1 远程攻击每 0.5s，无耐久
    pistol: ["Blunt", "Armored"],
    tentacle: ["Blunt", "Soft"],
    // Pierce
    bur: ["Pierce", "Normal"],
    cactus: ["Pierce", "Tough"],
    cactus_magic: ["Pierce", "Tough"],
    magic_cactus: ["Pierce", "Tough"],
    claw: ["Pierce", "Normal"],
    coral: ["Pierce", "Normal"],
    egg_beetle: ["Pierce", "Armored"],
    beetle_egg: ["Pierce", "Armored"],
    egg_b: ["Pierce", "Armored"],
    bgg: ["Pierce", "Armored"],
    fang: ["Pierce", "Normal"],
    fragment: ["Pierce", "Normal"],
    glass: ["Pierce", "Normal"],
    missile: ["Pierce", "Normal"],
    missile_mecha: ["Pierce", "Normal"],
    mecha_missile: ["Pierce", "Normal"],
    stinger: ["Pierce", "Normal"],
    stinger_blood: ["Pierce", "Normal"],
    blood_stinger: ["Pierce", "Normal"],
    thorn: ["Pierce", "Normal"],
    // Soft
    bean: ["Soft", "Normal"],
    broccoli: ["Soft", "Normal"],
    clay: ["Soft", "Normal"],
    clover: ["Soft", "Normal"],
    dahlia: ["Soft", "Normal"],
    dandelion: ["Soft", "Normal"],
    dust: ["Soft", "Normal"],
    ink: ["Soft", "Soft"],
    jelly: ["Soft", "Soft"],                 // 本体抗伤属性为 Soft
    leaf: ["Soft", "Normal"],
    leaf_dead: ["Soft", "Normal"],
    dead_leaf: ["Soft", "Normal"],
    leaf_golden: ["Soft", "Normal"],
    golden_leaf: ["Soft", "Normal"],
    leaf_magic: ["Soft", "Normal"],
    magic_leaf: ["Soft", "Normal"],
    orange: ["Soft", "Normal"],
    peas: ["Soft", "Normal"],
    pollen: ["Soft", "Normal"],
    sand: ["Soft", "Normal"],
    soil: ["Soft", "Normal"],
    starfish: ["Soft", "Normal"],
    stick: ["Soft", "Normal"],
    tomato: ["Soft", "Normal"],
    yucca: ["Soft", "Normal"],
    // 构筑里常用的缩写（gl / dl 系列）
    dl: ["Soft", "Normal"],
    gl: ["Soft", "Normal"]
};

// 生物：[抗伤属性, 体伤属性]。未收录的生物按 Normal / Normal 处理。
// 后缀定语（Hel Spider、Crab-Mecha 等）同时收录两种语序。
const MOB_TYPES = {
    target_dummy: ["Normal", "Normal"],

    // Normal 抗伤
    ant_egg: ["Normal", "Blunt"],
    baby_termite: ["Normal", "Blunt"],
    fire_ant_egg: ["Normal", "Blunt"],
    hornet: ["Normal", "Pierce"],
    sandstorm: ["Normal", "Soft"],
    soldier_termite: ["Normal", "Blunt"],
    spider: ["Normal", "Pierce"],
    spider_hel: ["Normal", "Pierce"],
    hel_spider: ["Normal", "Pierce"],
    termite_egg: ["Normal", "Blunt"],
    wasp: ["Normal", "Pierce"],
    wasp_hel: ["Normal", "Pierce"],
    hel_wasp: ["Normal", "Pierce"],
    worker_termite: ["Normal", "Blunt"],

    // Armored 抗伤
    assembler: ["Armored", "Blunt"],
    barrel: ["Armored", "Blunt"],
    cannon: ["Armored", "Blunt"],
    beetle: ["Armored", "Pierce"],
    beetle_hel: ["Armored", "Pierce"],
    hel_beetle: ["Armored", "Pierce"],
    beetle_mummy: ["Armored", "Pierce"],
    mummy_beetle: ["Armored", "Pierce"],
    beetle_pharaoh: ["Armored", "Pierce"],
    pharaoh_beetle: ["Armored", "Pierce"],
    beetle_nazar: ["Armored", "Pierce"],
    nazar_beetle: ["Armored", "Pierce"],
    crab: ["Armored", "Blunt"],
    crab_mecha: ["Armored", "Blunt"],
    mecha_crab: ["Armored", "Blunt"],
    hermite_crab: ["Armored", "Blunt"],
    hermit_crab: ["Armored", "Blunt"],
    leafbug: ["Armored", "Normal"],
    mecha_flower: ["Armored", "Blunt"],
    flower_mecha: ["Armored", "Blunt"],
    pistol_shrimp: ["Armored", "Blunt"],
    rock: ["Armored", "Normal"],
    scorpion: ["Armored", "Pierce"],
    shell: ["Armored", "Blunt"],
    spider_mecha: ["Armored", "Lightning"],
    mecha_spider: ["Armored", "Lightning"],
    tomb: ["Armored", "Blunt"],
    wasp_mecha: ["Armored", "Pierce"],
    mecha_wasp: ["Armored", "Pierce"],
    scarab: ["Armored", "Normal"],
    scarab_golden: ["Armored", "Normal"],
    golden_scarab: ["Armored", "Normal"],
    treasure_chest: ["Armored", "Blunt"],

    // Tough 抗伤
    ant_hole: ["Tough", "Normal"],
    cactus: ["Tough", "Pierce"],
    digger: ["Tough", "Blunt"],
    garbage: ["Tough", "Normal"],
    roach: ["Tough", "Normal"],
    starfish: ["Tough", "Normal"],
    termite_overmind: ["Tough", "Blunt"],

    // Soft 抗伤
    bubble: ["Soft", "Soft"],
    bush: ["Soft", "Soft"],
    bee: ["Soft", "Pierce"],
    dandelion: ["Soft", "Soft"],
    firefly: ["Soft", "Soft"],
    magic_firefly: ["Soft", "Soft"],
    fly: ["Soft", "Normal"],
    jellyfish: ["Soft", "Lightning"],
    kraken: ["Soft", "Soft"],
    leech: ["Soft", "Pierce"],
    mantis: ["Soft", "Pierce"],
    moth: ["Soft", "Soft"],
    sponge: ["Soft", "Soft"],
    squid: ["Soft", "Soft"],
    worm: ["Soft", "Normal"],
    worm_guts: ["Soft", "Normal"],

    // 初始种未收录时按 Normal 处理（golden_leafbug 遵从 leafbug）
    golden_leafbug: ["Armored", "Normal"]
};

// 花瓣 token → 属性；支持数量前缀已展开、稀有度前缀（m/u/s/q/t）、"_" 结尾、"_数字" 分支后缀
function petalTypesOf(token) {
    const base = normTypeKey(normalizePetalAlias(token));
    if (!base) return ["Normal", "Normal"];
    const variants = [base, base.replace(/_+$/, ""), base.replace(/_\d+$/, "")];
    for (const v of variants) {
        if (!v) continue;
        if (PETAL_TYPES[v]) return PETAL_TYPES[v];
        if (v.length > 1 && "musqt".indexOf(v[0]) !== -1) {
            const rest = v.slice(1);
            if (PETAL_TYPES[rest]) return PETAL_TYPES[rest];
        }
    }
    return ["Normal", "Normal"];
}

// 花瓣 token → 可能的 base 名集合（去掉稀有度前缀、尾部 _ / _数字、_blood 等）
function petalBaseCandidates(token) {
    const p = normTypeKey(normalizePetalAlias(token));
    const raws = new Set([p]);
    for (const x of [...raws]) {
        raws.add(x.replace(/_+$/, ""));
        raws.add(x.replace(/_\d+$/, ""));
    }
    for (const x of [...raws]) {
        if (x.endsWith("_blood")) raws.add(x.slice(0, -6));
    }
    const names = new Set();
    for (const x of raws) {
        names.add(x);
        if (x.startsWith("et")) names.add(x.slice(2));
        if (x.startsWith("t")) names.add(x.slice(1));
        if (x.length > 1 && "musq".includes(x[0])) names.add(x.slice(1));
    }
    return names;
}

// Duplicator：按全局 dup 增加子瓣数的花瓣
const DUP_MULTI_BASES = ["dandelion", "dust", "agg", "light", "orange", "pollen", "sand", "stinger"];
function isMultiSubpetalPetal(token) {
    const names = petalBaseCandidates(token);
    return DUP_MULTI_BASES.some(n => names.has(n));
}

// 不能被 Sdup / 高等级 dup 在首槽位复制的花瓣：fragment、coral、不可叠加的 clover / salt
const DUP_COPY_BLOCKED_BASES = ["fragment", "coral", "clover", "salt"];
function isDupCopyBlockedPetal(token) {
    const names = petalBaseCandidates(token);
    return DUP_COPY_BLOCKED_BASES.some(n => names.has(n));
}

// Sdup 的限定：q / Eternal 花瓣不受影响（Etdup 取消该限制）
function isHighRarityPetalToken(token) {
    const p = normTypeKey(token);
    if (p.startsWith("q")) return true;
    // 本身以 t 开头的基础花瓣（triangle / talisman / tomato 及其分支变体）不是 Eternal
    const base = p.replace(/_+$/, "").replace(/_\d+$/, "");
    if (base === "triangle" || base === "talisman" || base === "tomato") return false;
    // Eternal 前缀 t（含已有的 tbasic）
    if (p.startsWith("t")) return true;
    // fossil 仅 Unique 档，输入 fossil 时也按高稀有度处理
    return base.replace(/^[musq]/, "") === "fossil";
}

// laser 电伤组件（laser / laser_1）没有耐久属性；laser_0 本体有耐久属性
// Pistol Claw 的 pistol / pistol_1 是远程攻击，只攻击一次、无耐久；pistol_0 显示 Armored
function petalHasDurabilityDisplay(token) {
    const p = normTypeKey(normalizePetalAlias(token));
    if (/^(?:[musqt]_?)?pistol(?:_1)?$/.test(p)) return false;
    return !/^(?:[musqt]_?)?laser(?:_1)?$/.test(p);
}

// 多子瓣花瓣的子瓣数；Fragment 单独按稀有度计算且不受 dup 影响
const SUBPETAL_FIXED_COUNTS = {dandelion: 3, dust: 3, agg: 4, light: 5, orange: 3, pollen: 3, sand: 4};
function petalSubpetalCount(token, currentDup) {
    const candidates = petalBaseCandidates(token);
    for (const x of [...candidates]) {
        if (x.startsWith("blood_")) candidates.add(x.slice(6));
    }
    const base = ["dandelion", "dust", "agg", "fragment", "light", "orange", "pollen", "sand", "stinger"]
        .find(b => candidates.has(b));
    if (!base) return null;

    const p = normTypeKey(token);
    let rarity = "s";
    for (const r of ["m", "u", "s", "q", "t"]) {
        if (p === r + base || p.startsWith(r + base + "_") || p.startsWith(r + "_" + base)) {
            rarity = r;
            break;
        }
    }

    if (base === "fragment") {
        if (rarity === "m") return 1;
        if (rarity === "u") return 2;
        return 3;
    }
    if (base === "stinger") {
        return (rarity === "m" ? 3 : 5) + (currentDup || 0);
    }
    return SUBPETAL_FIXED_COUNTS[base] + (currentDup || 0);
}

function trimNum(n) {
    return String(Number(Number(n).toFixed(6)));
}

// 生物名 → 属性；支持稀有度前缀（m/u/s/q，可与名字直接相连或用 "_" 分隔）与两种定语语序
function mobTypesOf(name) {
    const n = normTypeKey(name);
    if (!n) return ["Normal", "Normal"];
    if (MOB_TYPES[n]) return MOB_TYPES[n];
    if (n.length > 1 && "musq".indexOf(n[0]) !== -1) {
        if (n[1] === "_" && MOB_TYPES[n.slice(2)]) return MOB_TYPES[n.slice(2)];
        if (MOB_TYPES[n.slice(1)]) return MOB_TYPES[n.slice(1)];
    }
    return ["Normal", "Normal"];
}

// 供 UI 使用
function getMobTypeInfo(name) {
    const t = mobTypesOf(name);
    return { body: t[0], atk: t[1] };
}


function rnd(x) { return Math.max(x, 0.05); }

function lvl(x) {
    for (let lv = 1; lv < 999; lv++) {
        let t = Math.floor(lv / 10) * 20;
        if (lv % 10 <= 4) t += lv % 10 - 1;
        else t += lv % 10;
        if (t >= x) return lv;
    }
    return 999;
}

// 大次数线性衰减伤害的闭式求和：sum_{i=0}^{n-1} max(0, factor*(ph - i*step) + offset)
// 仅在 n 很大时使用，避免小体伤 / 高耐久时 while 循环上百万次导致页面卡顿
function bigDmgSum(ph, step, factor, offset) {
    const n = Math.ceil(ph / step);
    let k = n;
    if (factor > 0) {
        k = Math.max(0, Math.min(n, Math.ceil((ph + offset / factor) / step)));
    } else if (offset <= 0) {
        k = 0;
    }
    if (k <= 0) return 0;
    const sumA = k * ph - step * k * (k - 1) / 2;
    return Math.max(0, factor * sumA + k * offset);
}

function d(pd, ph = 1, typ = "", spe = 0.0) {
    return _d(pd, ph, typ, spe) * dodgeMult;
}

// 生物体伤属性为 Lightning / Poison 时无视花瓣护甲（与 chip 的 90% 闪避判定同一条件）
function bodyDamageIgnoresArmor() {
    return mobAtkType === "Poison" || mobAtkType === "Lightning";
}

// bone 的护甲会逐次减半，等效耐久为 health + 2 * armor；P/L 体伤无视护甲时无额外耐久
function boneSurvivalHealth(health, armor) {
    return health + (bodyDamageIgnoresArmor() ? 0 : armor * 2);
}

function _d(pd, ph = 1, typ = "", spe = 0.0) {
    let res = 0;
    let m = ph;
    // 生物每次接触对花瓣造成的有效伤害（体伤 × 生物体伤属性对花瓣抗伤属性的倍率）
    const step = ed * takenMult;
    if (!(step > 0)) return 0;      // 防御：体伤 <= 0 时避免 while 死循环
    const factor = pd * dmgMult / ph;
    const big = Math.ceil(ph / step) > 5000;
    if (typ === "bone") {
        let pa = bodyDamageIgnoresArmor() ? 0 : spe;
        while (m > 0) {
            res += Math.max(0, pd * m / ph * dmgMult - ea);
            m -= Math.max(0, step - pa);
            pa /= 2;
        }
        return res;
    }
    if (typ === "claw") {
        // claw 的额外伤害是 Normal 属性，只有本体伤害吃 pierce 倍率
        const bonus = spe * TYPE_MULT.Normal[mobBodyType];
        if (big) return bigDmgSum(ph, step, factor, bonus - ea);
        while (m > 0) {
            res += Math.max(0, pd * m / ph * dmgMult + bonus - ea);
            m -= step;
        }
        return res;
    }
    if (typ === "summon") {
        // 召唤物按 Normal 抗伤处理（所有伤害属性对其倍率均为 1）
        return Math.max(0, pd * dmgMult - ea) * Math.ceil(ph / Math.max(0.01, ed - spe));
    }
    if (typ === "cannon") {
        // Cannon 的召唤物/子弹按 Armored 抗伤类型结算
        return Math.max(0, pd * dmgMult - ea) * Math.ceil(ph / Math.max(0.01, ed * takenMult));
    }
    if (typ === "lightning") {
        if (big) return bigDmgSum(ph, step, factor, 0);
        while (m > 0) {
            res += Math.max(0, pd * m / ph * dmgMult);
            m -= step;
        }
        return res;
    }
    if (big) return bigDmgSum(ph, step, factor, -ea);
    while (m > 0) {
        res += Math.max(0, pd * m / ph * dmgMult - ea);
        m -= step;
    }
    return res;
}

function h(ph) { return ph * (petalhealth + 0.15 * mdl + 0.3 * udl + 0.45 * dl + 0.6 * qdl); }
function mh(ph) { return ph * summoner; }
function fx(x) { return x <= 13 ? 0 : 0.0003664 * (x - 13.06); }
// Fossil：固定护甲 20995.2，不会随碰撞衰减（与 bone 的护甲不同）；P/L 体伤无视护甲
// 当每次接触的有效体伤 <= 护甲时花瓣永远打不完，此时 DPS = 单次伤害（扣生物护甲）× 250 次/秒
// 否则按生命周期总伤害 / 冷却计算（冷却里的一帧十判时间用实际接触次数）
function fossilDps(pd, ph, armor) {
    const step = ed * takenMult;
    const hitDmg = Math.max(0, pd * dmgMult - ea);
    const perHit = step - (bodyDamageIgnoresArmor() ? 0 : armor);
    if (perHit <= 0) return hitDmg * 250 * dodgeMult;
    const hits = Math.ceil(ph / perHit);
    const total = bigDmgSum(ph, perHit, pd * dmgMult / ph, -ea);
    return total / r(10, 1, hits) * dodgeMult;
}

function r(rel, ph = 1, hits = null) {
    let res = rnd(rel * reload * (0.825 ** ugl) * (0.8 ** gl) * (0.775 ** qgl) * (1.05 ** (mdl + udl + dl + qdl)));
    const n = hits === null ? Math.ceil(ph / Math.max(1e-9, ed * takenMult)) : hits;
    res += Math.floor(n / 10) * (1 / 25);
    res += fx(dis);
    return res;
}
function mr(rel, ph = 1) {
    let res = rnd(rel * reload * (0.825 ** ugl) * (0.8 ** gl) * (0.775 ** qgl) * (1.05 ** (mdl + udl + dl + qdl)));
    res += Math.ceil(ph / Math.max(1e-9, ed)) * (1 / 25);
    res += fx(dis);
    return res;
}
function mrType(rel, ph = 1) {
    let res = rnd(rel * reload * (0.825 ** ugl) * (0.8 ** gl) * (0.775 ** qgl) * (1.05 ** (mdl + udl + dl + qdl)));
    res += Math.ceil(ph / Math.max(1e-9, ed * takenMult)) * (1 / 25);
    res += fx(dis);
    return res;
}
function cannonDps(petal) {
    const c = cannonInfoOf(petal);
    if (!c) return null;
    const st = CANNON_STATS[c.rarity];
    if (c.variant === "0") {
        const hp = mh(st.summonHealth);
        return d(st.summonDamage, hp, "cannon") / mrType(20, hp);
    }
    return d(st.bulletDamage, st.bulletHealth, "cannon") / 2.9;
}
function hr(rel, ph = 1) {
    let res = rnd(rel * reload * (0.825 ** ugl) * (0.8 ** gl) * (0.775 ** qgl) * (1.05 ** (mdl + udl + dl + qdl)));
    res += Math.ceil(ph / Math.max(1e-9, ed * takenMult)) * (1 / 25);
    res += fx(dis);
    return res;
}

function cal(petal) {
    const f = (name) => {
        const p = normalizePetalAlias(petal);
        if (p === name || p === 's' + name) return true;
        // Eternal 前缀 t：除 Fossil / Mjolnir 外，与 Unique (q) 分支共用
        if (name[0] === 'q') {
            const rest = name.slice(1);
            if (rest !== 'fossil' && rest !== 'mjolnir' && p === 't' + rest) return true;
        }
        return false;
    };
    const t = () => {
        if (petal.length >= 2 && "0123456789".includes(petal[petal.length - 2])) {
            return parseInt(petal.slice(-2));
        }
        return parseInt(petal.slice(-1));
    };
    // Chip：90% 闪避只对非 Poison / Lightning 伤害生效；否则每轮只攻击 1 次
    const chipDps = (pd, ph) => {
        const hp = h(ph);
        if (bodyDamageIgnoresArmor()) {
            return d(pd, hp) / r(2.5, hp);
        }
        return d(pd, hp) * 10 / (r(2.5, hp) + 0.9 ** 10 / (1 - 0.9 ** 10) * 0.04);
    };

    // Anchor：全稀有度 Blunt / Armored；_0 无第二冷却，_1 追加固定 0.5s
    const anchor = anchorInfoOf(petal);
    if (anchor) {
        const hp = h(ANCHOR_HEALTH[anchor.rarity]);
        const second = anchor.variant === "1" ? 0.5 : 0;
        return d(ANCHOR_DAMAGE[anchor.rarity], hp) / (r(4, hp) + second);
    }

    const cannonValue = cannonDps(petal);
    if (cannonValue !== null) return cannonValue;

    if (f("mbasic") || f("mclover") || f("msalt") || f("msoil") || f("mtalisman") || f("myinyang")) return d(2430, h(2430))/r(2.5, h(2430));
    if (f("ubasic") || f("uclover") || f("usalt") || f("usoil") || f("utalisman") || f("uyinyang")) return d(7290, h(7290))/r(2.5, h(7290));
    if (f("basic") || f("clover") || f("salt") || f("soil") || f("talisman") || f("yinyang")) return d(21870, h(21870))/r(2.5, h(21870));
    if (f("qbasic") || f("qclover") || f("qsalt") || f("qsoil") || f("qtalisman") || f("qyinyang") || f("tbasic")) return d(65610, h(65610))/r(2.5, h(65610));

    if (f("fossil") || f("qfossil")) return fossilDps(32805, h(669222), 20995.2);

    // crystal：冷却 2.5s，Normal 伤害 / Normal 抗伤；m 档 2430 / 1215，每档 ×3
    if (f("mcrystal")) return d(2430, h(1215))/r(2.5, h(1215));
    if (f("ucrystal")) return d(7290, h(3645))/r(2.5, h(3645));
    if (f("crystal")) return d(21870, h(10935))/r(2.5, h(10935));
    if (f("qcrystal")) return d(65610, h(32805))/r(2.5, h(32805));

    if (f("mbattery")) return 8748*7/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("mbattery_") || petal.startsWith("smbattery_")) return 8748*t()/(r(2.5)+0.1) * dmgMult;
    if (f("ubattery")) return 26244*8/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("ubattery_") || petal.startsWith("subattery_")) return 26244*t()/(r(2.5)+0.1) * dmgMult;
    if (f("battery")) return 78732*9/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("battery_") || petal.startsWith("sbattery_")) return 78732*t()/(r(2.5)+0.1) * dmgMult;
    if (f("qbattery")) return 236196*10/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("qbattery_") || petal.startsWith("sqbattery_") || petal.startsWith("tbattery_")) return 236196*t()/(r(2.5)+0.1) * dmgMult;

    if (f("mbean") || f("mbean_0")) return d(6075, h(2916))/r(2, h(2916));
    if (f("mbean_1")) return d(9112.5, h(2916))/r(2, h(2916));
    if (f("ubean") || f("ubean_0")) return d(18225, h(8748))/r(2, h(8748));
    if (f("ubean_1")) return d(27337.5, h(8748))/r(2, h(8748));
    if (f("bean") || f("bean_0")) return d(54675, h(26244))/r(2, h(26244));
    if (f("bean_1")) return d(82012.5, h(26244))/r(2, h(26244));
    if (f("qbean") || f("qbean_0")) return d(164025, h(78732))/r(2, h(78732));
    if (f("qbean_1")) return d(246037.5, h(78732))/r(2, h(78732));

    if (f("mbone")) return d(3402, h(2430), "bone", 2430)/r(2.5, boneSurvivalHealth(h(2430), 2430));
    if (f("ubone")) return d(10206, h(7290), "bone", 7290)/r(2.5, boneSurvivalHealth(h(7290), 7290));
    if (f("bone")) return d(30618, h(21870), "bone", 21870)/r(2.5, boneSurvivalHealth(h(21870), 21870));
    if (f("qbone")) return d(91854, h(65610), "bone", 65610)/r(2.5, boneSurvivalHealth(h(65610), 65610));

    if (f("mbroccoli") || f("mbroccoli_0")) return d(4556.25, h(2430))/r(2.8, h(2430));
    if (f("mbroccoli_1") || f("mbroccoli_2") || f("mbroccoli_3")) return (d(4556.25, h(2430))+d(1518.75, h(810)))/r(2.8, h(2430))*t();
    if (f("ubroccoli") || f("ubroccoli_0")) return d(13668.75, h(7290))/r(2.8, h(7290));
    if (f("ubroccoli_1") || f("ubroccoli_2") || f("ubroccoli_3")) return (d(13668.75, h(7290))+d(4556.25, h(2430)))/r(2.8, h(7290))*t();
    if (f("broccoli") || f("broccoli_0")) return d(41006.25, h(21870))/r(2.8, h(21870));
    if (f("broccoli_1") || f("broccoli_2") || f("broccoli_3")) return (d(41006.25, h(21870))+d(13668.75, h(7290)))/r(2.8, h(21870))*t();
    if (f("qbroccoli") || f("qbroccoli_0")) return d(123018.75, h(65610))/r(2.8, h(65610));
    if (f("qbroccoli_1") || f("qbroccoli_2") || f("qbroccoli_3")) return (d(123018.75, h(65610))+d(41006.25, h(21870)))/r(2.8, h(65610))*t();

    if (f("mbur")) return d(1215, h(1215))/r(2, h(1215));
    if (f("ubur")) return d(3645, h(3645))/r(2, h(3645));
    if (f("bur")) return d(10935, h(10935))/r(2, h(10935));
    if (f("qbur")) return d(32805, h(32805))/r(2, h(32805));

    if (f("mcactus") || f("mcactus_magic")) return d(1701, h(3645))/r(1, h(3645));
    if (f("ucactus") || f("ucactus_magic")) return d(5103, h(10935))/r(1, h(10935));
    if (f("cactus") || f("cactus_magic")) return d(15309, h(32805))/r(1, h(32805));
    if (f("qcactus") || f("qcactus_magic")) return d(45927, h(98415))/r(1, h(98415));

    if (f("mcard")) return (d(1215, h(7290))/r(2.5, h(7290))+d(2430, h(6075))/r(2.5, h(6075))+d(3645, h(4860))/r(2.5, h(4860))+d(4860, h(3645))/r(2.5, h(3645)))/4;
    if (f("ucard")) return (d(3645, h(21870))/r(2.5, h(21870))+d(7290, h(18225))/r(2.5, h(18225))+d(10935, h(14580))/r(2.5, h(14580))+d(14580, h(10935))/r(2.5, h(10935)))/4;
    if (f("card")) return (d(10935, h(65610))/r(2.5, h(65610))+d(21870, h(54675))/r(2.5, h(54675))+d(32805, h(43740))/r(2.5, h(43740))+d(43740, h(32805))/r(2.5, h(32805)))/4;
    if (f("qcard")) return (d(32805, h(196830))/r(2.5, h(196830))+d(65610, h(164025))/r(2.5, h(164025))+d(98415, h(131220))/r(2.5, h(131220))+d(131220, h(98415))/r(2.5, h(98415)))/4;

    if (f("mcarrot_0")) return d(4860/5, h(4374))/r(1, h(4374));
    if (f("mcarrot") || f("mcarrot_1")) return d(4860, h(4374))/(r(1, h(4374))+0.5);
    if (f("ucarrot_0")) return d(14580/5, h(13122))/r(1, h(13122));
    if (f("ucarrot") || f("ucarrot_1")) return d(14580, h(13122))/(r(1, h(13122))+0.5);
    if (f("carrot_0")) return d(43740/5, h(39366))/r(1, h(39366));
    if (f("carrot") || f("carrot_1")) return d(43740, h(39366))/(r(1, h(39366))+0.5);
    if (f("qcarrot_0")) return d(131220/5, h(118098))/r(1, h(118098));
    if (f("qcarrot") || f("qcarrot_1") || f("carrot_1")) return d(131220, h(118098))/(r(1, h(118098))+0.5);

    if (f("mchip")) return chipDps(1701, 243);
    if (f("uchip")) return chipDps(5103, 729);
    if (f("chip")) return chipDps(15309, 2187);
    if (f("qchip")) return chipDps(45927, 6561);

    if (is_flower === "y") {
        if (f("mclaw_0")) return d(1215/2, h(2430))/r(3.5, h(2430));
        if (f("mclaw") || f("mclaw_1")) return d(1215/2, h(2430), "claw", 24300/2)/r(3.5, h(2430));
        if (f("uclaw_0")) return d(3645/2, h(7290))/r(3.5, h(7290));
        if (f("uclaw") || f("uclaw_1")) return d(3645/2, h(7290), "claw", 72900/2)/r(3.5, h(7290));
        if (f("claw_0")) return d(10935/2, h(21870))/r(3.5, h(21870));
        if (f("claw") || f("claw_1")) return d(10935/2, h(21870), "claw", 218700/2)/r(3.5, h(21870));
        if (f("qclaw_0")) return d(32805/2, h(65610))/r(3.5, h(65610));
        if (f("qclaw") || f("qclaw_1")) return d(32805/2, h(65610), "claw", 656100/2)/r(3.5, h(65610));
    }
    if (f("mclaw_0")) return d(1215, h(2430))/r(3.5, h(2430));
    if (f("mclaw") || f("mclaw_1")) return d(1215, h(2430), "claw", 24300)/r(3.5, h(2430));
    if (f("uclaw_0")) return d(3645, h(7290))/r(3.5, h(7290));
    if (f("uclaw") || f("uclaw_1")) return d(3645, h(7290), "claw", 72900)/r(3.5, h(7290));
    if (f("claw_0")) return d(10935, h(21870))/r(3.5, h(21870));
    if (f("claw") || f("claw_1")) return d(10935, h(21870), "claw", 218700)/r(3.5, h(21870));
    if (f("qclaw_0")) return d(32805, h(65610))/r(3.5, h(65610));
    if (f("qclaw") || f("qclaw_1")) return d(32805, h(65610), "claw", 656100)/r(3.5, h(65610));

    if (f("mclay") || f("mclay_0")) return d(1518.75, h(2430))/r(2, h(2430));
    if (f("mclay_1")) return d(30375, h(2430))/r(2, h(2430));
    if (f("uclay") || f("uclay_0")) return d(4556.25, h(7290))/r(2, h(7290));
    if (f("uclay_1")) return d(91125, h(7290))/r(2, h(7290));
    if (f("clay") || f("clay_0")) return d(13668.75, h(21870))/r(2, h(21870));
    if (f("clay_1")) return d(273375, h(21870))/r(2, h(21870));
    if (f("qclay") || f("qclay_0")) return d(41006.25, h(65610))/r(2, h(65610));
    if (f("qclay_1")) return d(820125, h(65610))/r(2, h(65610));

    if (f("mconch")) return d(3402, h(3888))/r(3.5, h(3888));
    if (f("uconch")) return d(10206, h(11664))/r(3.5, h(11664));
    if (f("conch")) return d(30618, h(34992))/r(3.5, h(34992));
    if (f("qconch")) return d(91854, h(104976))/r(3.5, h(104976));

    if (f("mtentacle")) return d(4860, h(7290))/r(3.5, h(7290));
    if (f("utentacle")) return d(14580, h(21870))/r(3.5, h(21870));
    if (f("tentacle")) return d(43740, h(65610))/r(3.5, h(65610));
    if (f("qtentacle")) return d(131220, h(196830))/r(3.5, h(196830));

    if (f("mpistol_0")) return d(1458, h(2916))/hr(2.2, h(2916));
    if (f("upistol_0")) return d(4374, h(8748))/hr(2.2, h(8748));
    if (f("pistol_0")) return d(13122, h(26244))/hr(2.2, h(26244));
    if (f("qpistol_0")) return d(39366, h(78732))/hr(2.2, h(78732));
    if (f("mpistol") || f("mpistol_1")) return Math.max(0, 7776 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("upistol") || f("upistol_1")) return Math.max(0, 23328 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("pistol") || f("pistol_1")) return Math.max(0, 69984 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("qpistol") || f("qpistol_1")) return Math.max(0, 209952 * dmgMult - ea) * dodgeMult / 0.5;

    if (f("mink")) return d(4131, h(1701))/r(3, h(1701));
    if (f("uink")) return d(12393, h(5103))/r(3, h(5103));
    if (f("ink")) return d(37179, h(15309))/r(3, h(15309));
    if (f("qink")) return d(111537, h(45927))/r(3, h(45927));

    if (f("mcog")) return d(4617, h(3159))/r(2.5, h(3159));
    if (f("ucog")) return d(13851, h(9477))/r(2.5, h(9477));
    if (f("cog")) return d(41553, h(28431))/r(2.5, h(28431));
    if (f("qcog")) return d(124659, h(85293))/r(2.5, h(85293));

    if (f("mcoin")) return d(3645, h(2430))/r(2.5, h(2430));
    if (f("ucoin")) return d(10935, h(7290))/r(2.5, h(7290));
    if (f("coin")) return d(32805, h(21870))/r(2.5, h(21870));
    if (f("qcoin")) return d(98415, h(65610))/r(2.5, h(65610));

    if (f("mcoral")) return d(2673*3/7)/(r(1.5)+0.08)*7;
    if (f("ucoral")) return d(8019*3/7)/(r(1.5)+0.08)*7;
    if (f("coral")) return d(24057*3/7)/(r(1.5)+0.08)*7;
    if (f("qcoral")) return d(72171*3/7)/(r(1.5)+0.08)*7;

    if (f("mcorn")) return d(1944, h(48600))/r(7, h(48600));
    if (f("ucorn")) return d(5832, h(145800))/r(7, h(145800));
    if (f("corn")) return d(17496, h(437400))/r(7, h(437400));
    if (f("qcorn")) return d(52488, h(1312200))/r(7, h(1312200));

    if (f("mdandelion")) return d(810, h(648))/r(1, h(648))*(3+dup);
    if (f("udandelion")) return d(2430, h(1944))/r(1, h(1944))*(3+dup);
    if (f("dandelion")) return d(7290, h(5832))/r(1, h(5832))*(3+dup);
    if (f("qdandelion")) return d(21870, h(17496))/r(1, h(17496))*(3+dup);

    if (f("mdice")) return d(2430*(2.7+1.36*luck), h(2430))/r(2.5, h(2430));
    if (f("udice")) return d(7290*(2.7+1.36*luck), h(7290))/r(2.5, h(7290));
    if (f("dice")) return d(21870*(2.7+1.36*luck), h(21870))/r(2.5, h(21870));
    if (f("qdice")) return d(65610*(2.7+1.36*luck), h(65610))/r(2.5, h(65610));

    if (f("mdomino")) return (d(0, h(3888))*7+d(243, h(3888))+d(243*2, h(3888))+d(243*3, h(3888))+d(243*4, h(3888))*2+d(243*5, h(3888))+d(243*6, h(3888))*2+d(243*8, h(3888))+d(243*9, h(3888))+d(243*10, h(3888))+d(243*12, h(3888))*2+d(243*15, h(3888))+d(243*16, h(3888))+d(243*18, h(3888))+d(243*20, h(3888))+d(243*24, h(3888))+d(243*25, h(3888))+d(243*30, h(3888))+d(243*36, h(3888)))/28/r(1.0, h(3888));
    if (f("udomino")) return (d(0, h(11664))*7+d(729, h(11664))+d(729*2, h(11664))+d(729*3, h(11664))+d(729*4, h(11664))*2+d(729*5, h(11664))+d(729*6, h(11664))*2+d(729*8, h(11664))+d(729*9, h(11664))+d(729*10, h(11664))+d(729*12, h(11664))*2+d(729*15, h(11664))+d(729*16, h(11664))+d(729*18, h(11664))+d(729*20, h(11664))+d(729*24, h(11664))+d(729*25, h(11664))+d(729*30, h(11664))+d(729*36, h(11664)))/28/r(1.0, h(11664));
    if (f("domino")) return (d(0, h(34992))*7+d(2187, h(34992))+d(2187*2, h(34992))+d(2187*3, h(34992))+d(2187*4, h(34992))*2+d(2187*5, h(34992))+d(2187*6, h(34992))*2+d(2187*8, h(34992))+d(2187*9, h(34992))+d(2187*10, h(34992))+d(2187*12, h(34992))*2+d(2187*15, h(34992))+d(2187*16, h(34992))+d(2187*18, h(34992))+d(2187*20, h(34992))+d(2187*24, h(34992))+d(2187*25, h(34992))+d(2187*30, h(34992))+d(2187*36, h(34992)))/28/r(1.0, h(34992));
    if (f("qdomino")) return (d(0, h(104976))*7+d(6561, h(104976))+d(6561*2, h(104976))+d(6561*3, h(104976))+d(6561*4, h(104976))*2+d(6561*5, h(104976))+d(6561*6, h(104976))*2+d(6561*8, h(104976))+d(6561*9, h(104976))+d(6561*10, h(104976))+d(6561*12, h(104976))*2+d(6561*15, h(104976))+d(6561*16, h(104976))+d(6561*18, h(104976))+d(6561*20, h(104976))+d(6561*24, h(104976))+d(6561*25, h(104976))+d(6561*30, h(104976))+d(6561*36, h(104976)))/28/r(1.0, h(104976));

    if (f("mdust")) return d(1316.25, h(405))/r(0.8, h(405))*(3+dup);
    if (f("udust")) return d(3948.75, h(1215))/r(0.8, h(1215))*(3+dup);
    if (f("dust")) return d(11846.25, h(3645))/r(0.8, h(3645))*(3+dup);
    if (f("qdust")) return d(35538.75, h(10935))/r(0.8, h(10935))*(3+dup);

    if (f("magg")) return d(1458, mh(60750), "summon")/mr(60, mh(60750))*(4+dup);
    if (f("uagg")) return d(4374, mh(182250), "summon")/mr(60, mh(182250))*(4+dup);
    if (f("agg")) return d(13122, mh(546750), "summon")/mr(60, mh(546750))*(4+dup);
    if (f("qagg")) return d(39366, mh(1640250), "summon")/mr(60, mh(1640250))*(4+dup);

    if (f("mbgg")) return d(1701, mh(121500), "summon")/mr(30, mh(121500));
    if (f("ubgg")) return d(5103, mh(364500), "summon")/mr(30, mh(364500));
    if (f("bgg")) return d(15309, mh(1093500), "summon")/mr(30, mh(1093500));
    if (f("qbgg")) return d(45927, mh(3280500), "summon")/mr(30, mh(3280500));

    if (f("mfang")) return d(3645)/r(3.5);
    if (f("ufang")) return d(10935)/r(3.5);
    if (f("fang")) return d(32805)/r(3.5);
    if (f("qfang")) return d(98415)/r(3.5);

    if (f("mfaster")) return d(2916, h(1215))/r(2.5, h(1215));
    if (f("ufaster")) return d(8748, h(3645))/r(2.5, h(3645));
    if (f("faster")) return d(26244, h(10935))/r(2.5, h(10935));
    if (f("qfaster")) return d(78732, h(32805))/r(2.5, h(32805));

    if (f("mfragment")) return d(243, h(243))/r(10, h(243));
    if (f("ufragment")) return d(364.5, h(364.5))/r(10, h(364.5))*2;
    if (f("fragment")) return d(729, h(729))/r(10, h(729))*3;
    if (f("tfragment")) return d(2187, h(2187))/r(10, h(2187))*3;
    if (f("qmjolnir")) return d(328050, h(328050), "lightning")/r(8, h(328050));

    if (f("mglass")) return d(5346);
    if (f("uglass")) return d(16038);
    if (f("glass")) return d(48114);
    if (f("qglass")) return d(144342);

    if (f("mgrapes") || f("mgrapes_0")) return d(911.25, h(1215))/r(1.5, h(1215));
    if (f("mgrapes_1") || f("mgrapes_2") || f("mgrapes_3") || f("mgrapes_4") || f("mgrapes_5") || f("mgrapes_6")) return d(911.25, h(1215))/r(1.5, h(1215)+0.5)*t()+(6075/0.7)*poison*(t()-1)*poMult;
    if (f("ugrapes") || f("ugrapes_0")) return d(2733.75, h(3645))/r(1.5, h(3645));
    if (f("ugrapes_1") || f("ugrapes_2") || f("ugrapes_3") || f("ugrapes_4") || f("ugrapes_5") || f("ugrapes_6")) return d(2733.75, h(3645))/r(1.5, h(3645)+0.5)*t()+(18225/0.7)*poison*(t()-1)*poMult;
    if (f("grapes") || f("grapes_0")) return d(8201.25, h(10935))/r(1.5, h(10935));
    if (f("grapes_1") || f("grapes_2") || f("grapes_3") || f("grapes_4") || f("grapes_5") || f("grapes_6")) return d(8201.25, h(10935))/r(1.5, h(10935)+0.5)*t()+(54675/0.7)*poison*(t()-1)*poMult;
    if (f("qgrapes") || f("qgrapes_0")) return d(24603.75, h(32805))/r(1.5, h(32805))+(164025/0.7)*poison*poMult;
    if (f("qgrapes_1") || f("qgrapes_2") || f("qgrapes_3") || f("qgrapes_4") || f("qgrapes_5") || f("qgrapes_6")) return d(24603.75, h(32805))/r(1.5, h(32805)+0.5)*t()+(164025/0.7)*poison*(t()-1)*poMult;

    if (f("mheavy")) return d(3159, h(36450))/r(10, h(36450));
    if (f("uheavy")) return d(9477, h(109350))/r(10, h(109350));
    if (f("heavy")) return d(28431, h(328050))/r(10, h(328050));
    if (f("qheavy")) return d(85293, h(984150))/r(10, h(984150));

    if (is_flower === "y") {
        if (f("miris")) return d(1215/2, h(1215))/r(4, h(1215));
        if (f("uiris")) return d(3645/2, h(3645))/r(4, h(3645));
        if (f("iris")) return d(10935/2, h(10935))/r(4, h(10935));
        if (f("qiris")) return d(32805/2, h(32805))/r(4, h(32805));
    }
    if (f("miris")) return d(1215, h(1215))/r(4, h(1215));
    if (f("uiris")) return d(3645, h(3645))/r(4, h(3645));
    if (f("iris")) return d(10935, h(10935))/r(4, h(10935));
    if (f("qiris")) return d(32805, h(32805))/r(4, h(32805));

    if (f("mjelly")) return d(2430, h(2430))/hr(10, h(2430));
    if (f("ujelly")) return d(7290, h(7290))/hr(10, h(7290));
    if (f("jelly")) return d(21870, h(21870))/hr(10, h(21870));
    if (f("qjelly")) return d(65610, h(65610))/hr(10, h(65610));

    if (f("mlaser_0")) return d(1215, h(2430))/hr(5, h(2430));
    if (f("mlaser") || f("mlaser_1")) return 12150 * dmgMult;
    if (f("ulaser_0")) return d(3645, h(7290))/hr(5, h(7290));
    if (f("ulaser") || f("ulaser_1")) return 36450 * dmgMult;
    if (f("laser_0")) return d(10935, h(21870))/hr(5, h(21870));
    if (f("laser") || f("laser_1")) return 109350 * dmgMult;
    if (f("qlaser_0")) return d(32805, h(65610))/hr(5, h(65610));
    if (f("qlaser") || f("qlaser_1")) return 328050 * dmgMult;

    if (f("mleaf") || f("mleaf(magic)")) return d(4860, h(2916))/r(1.8, h(2916));
    if (f("uleaf") || f("uleaf(magic)")) return d(14580, h(8748))/r(1.8, h(8748));
    if (f("leaf") || f("leaf(magic)")) return d(43740, h(26244))/r(1.8, h(26244));
    if (f("qleaf") || f("qleaf(magic)")) return d(131220, h(78732))/r(1.8, h(78732));

    if (f("mdl") || f("mleaf(dead)")) return d(4860, h(2916))/r(1.8/1.05, h(2916/petalhealth*(petalhealth-0.15)));
    if (f("udl") || f("uleaf(dead)")) return d(14580, h(8748))/r(1.8/1.05, h(8748/petalhealth*(petalhealth-0.3)));
    if (f("dl") || f("leaf(dead)")) return d(43740, h(26244))/r(1.8/1.05, h(26244/petalhealth*(petalhealth-0.45)));
    if (f("qdl") || f("qleaf(dead)")) return d(131220, h(78732))/r(1.8/1.05, h(78732/petalhealth*(petalhealth-0.6)));

    if (f("ugl") || f("uleaf(golden)")) return d(14580, h(8748))/r(2.5/0.825, h(8748));
    if (f("gl") || f("leaf(golden)")) return d(43740, h(26244))/r(2.5/0.8, h(26244));
    if (f("qgl") || f("qleaf(golden)")) return d(131220, h(78732))/r(2.5/0.775, h(78732));

    if (f("mlentil")) return d(3159, h(2916))/r(2, h(2916));
    if (f("ulentil")) return d(9477, h(8748))/r(2, h(8748));
    if (f("lentil")) return d(28431, h(26244))/r(2, h(26244));
    if (f("qlentil")) return d(85293, h(78732))/r(2, h(78732));

    if (f("mlight")) return d(631.8, h(243))/r(0.8, h(243))*(5+dup);
    if (f("ulight")) return d(1895.4, h(729))/r(0.8, h(729))*(5+dup);
    if (f("light")) return d(5686.2, h(2187))/r(0.8, h(2187))*(5+dup);
    if (f("qlight")) return d(17058.6, h(6561))/r(0.8, h(6561))*(5+dup);

    if (f("mlightning")) return 2916*7/r(2.5)*dmgMult;
    if (petal.startsWith("mlightning_")) return 2916*t()/r(2.5)*dmgMult;
    if (f("ulightning")) return 8748*8/r(2.5)*dmgMult;
    if (petal.startsWith("ulightning_")) return 8748*t()/r(2.5)*dmgMult;
    if (f("lightning")) return 26244*9/r(2.5)*dmgMult;
    if (petal.startsWith("lightning_")) return 26244*t()/r(2.5)*dmgMult;
    if (f("qlightning")) return 78732*10/r(2.5)*dmgMult;
    if (petal.startsWith("qlightning_") || petal.startsWith("tlightning_")) return 78732*t()/r(2.5)*dmgMult;

    if (f("mmissile_0") || f("mmissile(mecha)_0")) return d(8505/5, h(486))/r(1.5, h(486));
    if (f("mmissile") || f("mmissile_1") || f("mmissile(mecha)") || f("mmissile(mecha)_1")) return d(8505, h(486))/(r(1.5, h(486))+0.5);
    if (f("umissile_0") || f("umissile(mecha)_0")) return d(25515/5, h(1458))/r(1.5, h(1458));
    if (f("umissile") || f("umissile_1") || f("umissile(mecha)") || f("umissile(mecha)_1")) return d(25515, h(1458))/(r(1.5, h(1458))+0.5);
    if (f("missile_0") || f("missile(mecha)_0")) return d(76545/5, h(4374))/r(1.5, h(4374));
    if (f("missile") || f("missile_1") || f("missile(mecha)") || f("missile(mecha)_1")) return d(76545, h(4374))/(r(1.5, h(4374))+0.5);
    if (f("qmissile_0") || f("qmissile(mecha)_0")) return d(229635/5, h(13122))/r(1.5, h(13122));
    if (f("qmissile") || f("qmissile_1") || f("qmissile(mecha)") || f("qmissile(mecha)_1")) return d(229635, h(13122))/(r(1.5, h(13122))+0.5);

    if (f("morange")) return d(2430, h(1620))/r(3.5, h(1620))*(3+dup);
    if (f("uorange")) return d(7290, h(4860))/r(3.5, h(4860))*(3+dup);
    if (f("orange")) return d(21870, h(14580))/r(3.5, h(14580))*(3+dup);
    if (f("qorange")) return d(65610, h(43740))/r(3.5, h(43740))*(3+dup);

    if (f("mpearl") || f("mpearl_0")) return d(4860, h(12150))/r(4, h(12150));
    if (f("mpearl_1")) return d(4860, h(12150))/(r(4, h(12150))+0.5);
    if (f("upearl") || f("upearl_0")) return d(14580, h(36450))/r(4, h(36450));
    if (f("upearl_1")) return d(14580, h(36450))/(r(4, h(36450))+0.5);
    if (f("pearl") || f("pearl_0")) return d(43740, h(109350))/r(4, h(109350));
    if (f("pearl_1")) return d(43740, h(109350))/(r(4, h(109350))+0.5);
    if (f("qpearl") || f("qpearl_0")) return d(131220, h(328050))/r(4, h(328050));
    if (f("qpearl_1")) return d(131220, h(328050))/(r(4, h(328050))+0.5);

    if (f("mpeas") || f("mpeas_0")) return d(4556.25, h(1215))/r(1.5, h(1215));
    if (f("mpeas_1") || f("mpeas_2") || f("mpeas_3") || f("mpeas_4") || f("mpeas_5") || f("mpeas_6")) return d(4556.25, h(1215))/(r(1.5, h(1215))+0.5)*t();
    if (f("upeas") || f("upeas_0")) return d(13668.75, h(3645))/r(1.5, h(3645));
    if (f("upeas_1") || f("upeas_2") || f("upeas_3") || f("upeas_4") || f("upeas_5") || f("upeas_6")) return d(13668.75, h(3645))/(r(1.5, h(3645))+0.5)*t();
    if (f("peas") || f("peas_0")) return d(41006.25, h(10935))/r(1.5, h(10935));
    if (f("peas_1") || f("peas_2") || f("peas_3") || f("peas_4") || f("peas_5") || f("peas_6")) return d(41006.25, h(10935))/(r(1.5, h(10935))+0.5)*t();
    if (f("qpeas") || f("qpeas_0")) return d(123018.75, h(32805))/r(1.5, h(32805));
    if (f("qpeas_1") || f("qpeas_2") || f("qpeas_3") || f("qpeas_4") || f("qpeas_5") || f("qpeas_6")) return d(123018.75, h(32805))/(r(1.5, h(32805))+0.5)*t();

    if (f("mpincer")) return d(1215, h(1215))/r(2.5, h(1215));
    if (f("upincer")) return d(3645, h(3645))/r(2.5, h(3645));
    if (f("pincer")) return d(10935, h(10935))/r(2.5, h(10935));
    if (f("qpincer")) return d(32805, h(32805))/r(2.5, h(32805));

    if (f("mpollen_0")) return d(3847.5, h(405))/r(2, h(405))*(3+dup);
    if (f("mpollen") || f("mpollen_1")) return d(3847.5, h(405))/(r(2, h(405))+0.5)*(3+dup);
    if (f("upollen_0")) return d(11542.5, h(1215))/r(2, h(1215))*(3+dup);
    if (f("upollen") || f("upollen_1")) return d(11542.5, h(1215))/(r(2, h(1215))+0.5)*(3+dup);
    if (f("pollen_0")) return d(34627.5, h(3645))/r(2, h(3645))*(3+dup);
    if (f("pollen") || f("pollen_1")) return d(34627.5, h(3645))/(r(2, h(3645))+0.5)*(3+dup);
    if (f("qpollen_0")) return d(103882.5, h(10935))/r(2, h(10935))*(3+dup);
    if (f("qpollen") || f("qpollen_1")) return d(103882.5, h(10935))/(r(2, h(10935))+0.5)*(3+dup);

    if (f("mprivet")) return poisond*0.2/r(4*0.7**5)*poMult;
    if (f("uprivet")) return poisond*0.2/r(4*0.7**6)*poMult;
    if (f("privet")) return poisond*0.2/r(4*0.7**7)*poMult;
    if (f("qprivet")) return poisond*0.2/r(4*0.7**8)*poMult;

    if (f("mrice")) return d(972, h(243))/r(0.05, h(243));
    if (f("urice")) return d(2916, h(729))/r(0.05, h(729));
    if (f("rice")) return d(8748, h(2187))/r(0.05, h(2187));
    if (f("qrice")) return d(26244, h(6561))/r(0.05, h(6561));

    if (f("mrock")) return d(5346, h(7290))/r(3, h(7290));
    if (f("urock")) return d(16038, h(21870))/r(3, h(21870));
    if (f("rock")) return d(48114, h(65610))/r(3, h(65610));
    if (f("qrock")) return d(144342, h(196830))/r(3, h(196830));

    if (f("msand")) return d(1518.75, h(303.75))/r(1.5, h(303.75))*(4+dup);
    if (f("usand")) return d(4556.25, h(911.25))/r(1.5, h(911.25))*(4+dup);
    if (f("sand")) return d(13668.75, h(2733.75))/r(1.5, h(2733.75))*(4+dup);
    if (f("qsand")) return d(41006.25, h(8201.25))/r(1.5, h(8201.25))*(4+dup);

    if (f("msawblade")) return d(9234, h(6075))/r(2.5, h(6075));
    if (f("usawblade")) return d(27702, h(18225))/r(2.5, h(18225));
    if (f("sawblade")) return d(83106, h(54675))/r(2.5, h(54675));
    if (f("qsawblade")) return d(249318, h(164025))/r(2.5, h(164025));

    if (f("msquare")) return d(2430, mh(110565), "summon", 194.4)/mr(60, mh(110565));
    if (f("usquare")) return d(7290, mh(5103000), "summon", 583.2)/mr(120, mh(5103000));
    if (f("square")) return d(21870, mh(153090000), "summon", 583.2)/mr(600, mh(153090000));
    if (f("qsquare")) return d(65610, mh(918540032), "summon", 583.2)/mr(3600, mh(918540032));

    if (f("mstarfish")) return d(1215, h(1701))/r(1.5, h(1701));
    if (f("ustarfish")) return d(3645, h(5103))/r(1.5, h(5103));
    if (f("starfish")) return d(10935, h(15309))/r(1.5, h(15309));
    if (f("qstarfish")) return d(32805, h(45927))/r(1.5, h(45927));

    if (f("mstick")) return d(7290, mh(7290), "summon")/5*4;
    if (f("ustick")) return d(21870, mh(21870), "summon")/5*4;
    if (f("stick")) return d(65610, mh(65610), "summon")/5*4;
    if (f("qstick")) return d(196830, mh(196830), "summon")/5*4;

    if (f("mstinger")) return d(8100)/r(10)*(3+dup);
    if (f("ustinger")) return d(14580)/r(10)*(5+dup);
    if (f("stinger")) return d(43740)/r(10)*(5+dup);
    if (f("qstinger")) return d(131220)/r(10)*(5+dup);

    const thornRarity = thornRarityOf(petal);
    if (thornRarity) return d(THORN_DAMAGE[thornRarity]) / (r(1) + 1.2);

    if (f("mstinger(blood)")) return d(8100)/r(7.5)*(3+dup);
    if (f("ustinger(blood)")) return d(14580)/r(7.5)*(5+dup);
    if (f("stinger(blood)")) return d(43740)/r(7.5)*(5+dup);
    if (f("qstinger(blood)")) return d(131220)/r(7.5)*(5+dup);

    if (f("mtomato_0")) return d(1518.75, h(2430))/r(2.5, h(2430));
    if (f("mtomato") || f("mtomato_1")) return d(21262.5, h(2430))/(r(2.5, h(2430))+1);
    if (f("utomato_0")) return d(4556.25, h(7290))/r(2.5, h(7290));
    if (f("utomato") || f("utomato_1")) return d(63787.5, h(7290))/(r(2.5, h(7290))+1);
    if (f("tomato_0")) return d(13668.75, h(21870))/r(2.5, h(21870));
    if (f("tomato") || f("tomato_1")) return d(191362.5, h(21870))/(r(2.5, h(21870))+1);
    if (f("qtomato_0")) return d(41006.25, h(65610))/r(2.5, h(65610));
    if (f("qtomato") || f("qtomato_1")) return d(574087.5, h(65610))/(r(2.5, h(65610))+1);

    if (f("mtriangle")) return d(1215+972*(mtri-1), h(2430))/r(2.0, h(2430));
    if (f("utriangle")) return d(3645+2916*(utri-1), h(7290))/r(2.0, h(7290));
    if (f("triangle")) return d(10935+8748*(tri-1), h(21870))/r(2.0, h(21870));
    if (f("qtriangle")) return d(32805+26244*tri, h(65610))/r(2.0, h(65610));

    if (f("muranium")) return 0;
    if (f("uuranium")) return 0;
    if (f("uranium")) return 0;
    if (f("quranium")) return 0;

    if (f("mweb(electric)")) return 1215 * dmgMult;
    if (f("uweb(electric)")) return 3645 * dmgMult;
    if (f("web(electric)")) return 10935 * dmgMult;
    if (f("qweb(electric)")) return 32805 * dmgMult;

    if (f("mwing")) return d(4860, h(2430))/r(3, h(2430));
    if (f("uwing")) return d(14580, h(7290))/r(3, h(7290));
    if (f("wing")) return d(43740, h(21870))/r(3, h(21870));
    if (f("qwing")) return d(131220, h(65610))/r(3, h(65610));

    if (f("myucca")) return d(1215, h(2430))/r(2.5, h(2430));
    if (f("uyucca")) return d(3645, h(7290))/r(2.5, h(7290));
    if (f("yucca")) return d(10935, h(21870))/r(2.5, h(21870));
    if (f("qyucca")) return d(32805, h(65610))/r(2.5, h(65610));
    return 0;
}

function calw(petal, angle) {
    const f = (name) => {
        const p = normalizePetalAlias(petal);
        if (p === name || p === 's' + name) return true;
        // Eternal 前缀 t：除 Fossil / Mjolnir 外，与 Unique (q) 分支共用
        if (name[0] === 'q') {
            const rest = name.slice(1);
            if (rest !== 'fossil' && rest !== 'mjolnir' && p === 't' + rest) return true;
        }
        return false;
    };
    const t = () => {
        if (petal.length >= 2 && "0123456789".includes(petal[petal.length - 2])) {
            return parseInt(petal.slice(-2));
        }
        return parseInt(petal.slice(-1));
    };
    const g = (rel) => {
        let ang = angle / 360;
        let lap = Math.floor(rel / T);
        let den = rel - lap * T;
        // 整圈边界：den→0+ 时通用式的极限为 1/lap，直接取极限，避免 ceil(∞) 造成的 NaN 与数值尖峰
        if (den === 0) return lap > 0 ? 1 / lap : 1;
        return Math.ceil(T * ang / den) / (lap * Math.ceil(T * ang / den) + 1);
    };
    // Chip：90% 闪避只对非 Poison / Lightning 伤害生效；否则每轮只攻击 1 次
    const chipDps = (pd, ph) => {
        const hp = h(ph);
        if (bodyDamageIgnoresArmor()) {
            return d(pd, hp) / T * g(r(2.5, hp));
        }
        return d(pd, hp) * 10 / T * g(r(2.5, hp) + 0.9 ** 10 / (1 - 0.9 ** 10) * 0.04);
    };

    // Anchor：全稀有度 Blunt / Armored；_0 无第二冷却，_1 追加固定 0.5s
    const anchor = anchorInfoOf(petal);
    if (anchor) {
        const hp = h(ANCHOR_HEALTH[anchor.rarity]);
        const second = anchor.variant === "1" ? 0.5 : 0;
        return d(ANCHOR_DAMAGE[anchor.rarity], hp) / T * g(r(4, hp) + second);
    }

    const cannonValue = cannonDps(petal);
    if (cannonValue !== null) return cannonValue;

    if (f("mbasic") || f("mclover") || f("msalt") || f("msoil") || f("mtalisman") || f("myinyang")) return d(2430, h(2430))/T*g(r(2.5, h(2430)));
    if (f("ubasic") || f("uclover") || f("usalt") || f("usoil") || f("utalisman") || f("uyinyang")) return d(7290, h(7290))/T*g(r(2.5, h(7290)));
    if (f("basic") || f("clover") || f("salt") || f("soil") || f("talisman") || f("yinyang")) return d(21870, h(21870))/T*g(r(2.5, h(21870)));
    if (f("qbasic") || f("qclover") || f("qsalt") || f("qsoil") || f("qtalisman") || f("qyinyang") || f("tbasic")) return d(65610, h(65610))/T*g(r(2.5, h(65610)));

    if (f("fossil") || f("qfossil")) {
        // 永不打碎时 wheel 模式按接触时间占比（angle/360）折算
        const armorF = bodyDamageIgnoresArmor() ? 0 : 20995.2, phF = h(669222);
        const stepF = ed * takenMult, perHitF = stepF - armorF;
        const hitDmgF = Math.max(0, 32805 * dmgMult - ea);
        if (perHitF <= 0) return hitDmgF * 250 * (angle / 360) * dodgeMult;
        const hitsF = Math.ceil(phF / perHitF);
        return bigDmgSum(phF, perHitF, 32805 * dmgMult / phF, -ea) / T * g(r(10, 1, hitsF)) * dodgeMult;
    }

    if (f("mcrystal")) return d(2430, h(1215))/T*g(r(2.5, h(1215)));
    if (f("ucrystal")) return d(7290, h(3645))/T*g(r(2.5, h(3645)));
    if (f("crystal")) return d(21870, h(10935))/T*g(r(2.5, h(10935)));
    if (f("qcrystal")) return d(65610, h(32805))/T*g(r(2.5, h(32805)));

    if (f("mbattery")) return 8748*7/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("mbattery_") || petal.startsWith("smbattery_")) return 8748*t()/(r(2.5)+0.1) * dmgMult;
    if (f("ubattery")) return 26244*8/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("ubattery_") || petal.startsWith("subattery_")) return 26244*t()/(r(2.5)+0.1) * dmgMult;
    if (f("battery")) return 78732*9/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("battery_") || petal.startsWith("sbattery_")) return 78732*t()/(r(2.5)+0.1) * dmgMult;
    if (f("qbattery")) return 236196*10/(r(2.5)+0.1) * dmgMult;
    if (petal.startsWith("qbattery_") || petal.startsWith("sqbattery_") || petal.startsWith("tbattery_")) return 236196*t()/(r(2.5)+0.1) * dmgMult;

    if (f("mbean") || f("mbean_0")) return d(6075, h(2916))/T*g(r(2, h(2916)));
    if (f("mbean_1")) return d(9112.5, h(2916))/T*g(r(2, h(2916)));
    if (f("ubean") || f("ubean_0")) return d(18225, h(8748))/T*g(r(2, h(8748)));
    if (f("ubean_1")) return d(27337.5, h(8748))/T*g(r(2, h(8748)));
    if (f("bean") || f("bean_0")) return d(54675, h(26244))/T*g(r(2, h(26244)));
    if (f("bean_1")) return d(82012.5, h(26244))/T*g(r(2, h(26244)));
    if (f("qbean") || f("qbean_0")) return d(164025, h(78732))/T*g(r(2, h(78732)));
    if (f("qbean_1")) return d(246037.5, h(78732))/T*g(r(2, h(78732)));

    if (f("mbone")) return d(3402, h(2430), "bone", 2430)/T*g(r(2.5, boneSurvivalHealth(h(2430), 2430)));
    if (f("ubone")) return d(10206, h(7290), "bone", 7290)/T*g(r(2.5, boneSurvivalHealth(h(7290), 7290)));
    if (f("bone")) return d(30618, h(21870), "bone", 21870)/T*g(r(2.5, boneSurvivalHealth(h(21870), 21870)));
    if (f("qbone")) return d(91854, h(65610), "bone", 65610)/T*g(r(2.5, boneSurvivalHealth(h(65610), 65610)));

    if (f("mbroccoli") || f("mbroccoli_0")) return d(4556.25, h(2430))/T*g(r(2.8, h(2430)));
    if (f("mbroccoli_1") || f("mbroccoli_2") || f("mbroccoli_3")) return (d(4556.25, h(2430))+d(1518.75, h(810)))/T*g(r(2.8, h(2430)))*t();
    if (f("ubroccoli") || f("ubroccoli_0")) return d(13668.75, h(7290))/T*g(r(2.8, h(7290)));
    if (f("ubroccoli_1") || f("ubroccoli_2") || f("ubroccoli_3")) return (d(13668.75, h(7290))+d(4556.25, h(2430)))/T*g(r(2.8, h(7290)))*t();
    if (f("broccoli") || f("broccoli_0")) return d(41006.25, h(21870))/T*g(r(2.8, h(21870)));
    if (f("broccoli_1") || f("broccoli_2") || f("broccoli_3")) return (d(41006.25, h(21870))+d(13668.75, h(7290)))/T*g(r(2.8, h(21870)))*t();
    if (f("qbroccoli") || f("qbroccoli_0")) return d(123018.75, h(65610))/T*g(r(2.8, h(65610)));
    if (f("qbroccoli_1") || f("qbroccoli_2") || f("qbroccoli_3")) return (d(123018.75, h(65610))+d(41006.25, h(21870)))/T*g(r(2.8, h(65610)))*t();

    if (f("mbur")) return d(1215, h(1215))/T*g(r(2, h(1215)));
    if (f("ubur")) return d(3645, h(3645))/T*g(r(2, h(3645)));
    if (f("bur")) return d(10935, h(10935))/T*g(r(2, h(10935)));
    if (f("qbur")) return d(32805, h(32805))/T*g(r(2, h(32805)));

    if (f("mcactus") || f("mcactus_magic")) return d(1701, h(3645))/T*g(r(1, h(3645)));
    if (f("ucactus") || f("ucactus_magic")) return d(5103, h(10935))/T*g(r(1, h(10935)));
    if (f("cactus") || f("cactus_magic")) return d(15309, h(32805))/T*g(r(1, h(32805)));
    if (f("qcactus") || f("qcactus_magic")) return d(45927, h(98415))/T*g(r(1, h(98415)));

    if (f("mcard")) return (d(1215, h(7290))/r(2.5, h(7290))+d(2430, h(6075))/r(2.5, h(6075))+d(3645, h(4860))/r(2.5, h(4860))+d(4860, h(3645))/T*g(r(2.5, h(3645))))/4;
    if (f("ucard")) return (d(3645, h(21870))/r(2.5, h(21870))+d(7290, h(18225))/r(2.5, h(18225))+d(10935, h(14580))/r(2.5, h(14580))+d(14580, h(10935))/T*g(r(2.5, h(10935))))/4;
    if (f("card")) return (d(10935, h(65610))/r(2.5, h(65610))+d(21870, h(54675))/r(2.5, h(54675))+d(32805, h(43740))/r(2.5, h(43740))+d(43740, h(32805))/T*g(r(2.5, h(32805))))/4;
    if (f("qcard")) return (d(32805, h(196830))/r(2.5, h(196830))+d(65610, h(164025))/r(2.5, h(164025))+d(98415, h(131220))/r(2.5, h(131220))+d(131220, h(98415))/T*g(r(2.5, h(98415))))/4;

    if (f("mcarrot_0")) return d(4860/5, h(4374))/T*g(r(1, h(4374)));
    if (f("ucarrot_0")) return d(14580/5, h(13122))/T*g(r(1, h(13122)));
    if (f("carrot_0")) return d(43740/5, h(39366))/T*g(r(1, h(39366)));
    if (f("qcarrot_0")) return d(131220/5, h(118098))/T*g(r(1, h(118098)));
    if (f("mcarrot") || f("mcarrot_1")) return d(4860, h(4374))/T*g(r(1, h(4374))+0.5);
    if (f("ucarrot") || f("ucarrot_1")) return d(14580, h(13122))/T*g(r(1, h(13122))+0.5);
    if (f("carrot") || f("carrot_1")) return d(43740, h(39366))/T*g(r(1, h(39366))+0.5);
    if (f("qcarrot") || f("qcarrot_1") || f("carrot_1")) return d(131220, h(118098))/T*g(r(1, h(118098))+0.5);

    if (f("mchip")) return chipDps(1701, 243);
    if (f("uchip")) return chipDps(5103, 729);
    if (f("chip")) return chipDps(15309, 2187);
    if (f("qchip")) return chipDps(45927, 6561);

    if (is_flower === "y") {
        if (f("mclaw_0")) return d(1215/2, h(2430))/T*g(r(3.5, h(2430)));
        if (f("mclaw") || f("mclaw_1")) return d(1215/2, h(2430), "claw", 24300/2)/T*g(r(3.5, h(2430)));
        if (f("uclaw_0")) return d(3645/2, h(7290))/T*g(r(3.5, h(7290)));
        if (f("uclaw") || f("uclaw_1")) return d(3645/2, h(7290), "claw", 72900/2)/T*g(r(3.5, h(7290)));
        if (f("claw_0")) return d(10935/2, h(21870))/T*g(r(3.5, h(21870)));
        if (f("claw") || f("claw_1")) return d(10935/2, h(21870), "claw", 218700/2)/T*g(r(3.5, h(21870)));
        if (f("qclaw_0")) return d(32805/2, h(65610))/T*g(r(3.5, h(65610)));
        if (f("qclaw") || f("qclaw_1")) return d(32805/2, h(65610), "claw", 656100/2)/T*g(r(3.5, h(65610)));
    }
    if (f("mclaw_0")) return d(1215, h(2430))/T*g(r(3.5, h(2430)));
    if (f("mclaw") || f("mclaw_1")) return d(1215, h(2430), "claw", 24300)/T*g(r(3.5, h(2430)));
    if (f("uclaw_0")) return d(3645, h(7290))/T*g(r(3.5, h(7290)));
    if (f("uclaw") || f("uclaw_1")) return d(3645, h(7290), "claw", 72900)/T*g(r(3.5, h(7290)));
    if (f("claw_0")) return d(10935, h(21870))/T*g(r(3.5, h(21870)));
    if (f("claw") || f("claw_1")) return d(10935, h(21870), "claw", 218700)/T*g(r(3.5, h(21870)));
    if (f("qclaw_0")) return d(32805, h(65610))/T*g(r(3.5, h(65610)));
    if (f("qclaw") || f("qclaw_1")) return d(32805, h(65610), "claw", 656100)/T*g(r(3.5, h(65610)));

    if (f("mclay") || f("mclay_0")) return d(1518.75, h(2430))/T*g(r(2, h(2430)));
    if (f("mclay_1")) return d(30375, h(2430))/T*g(r(2, h(2430)));
    if (f("uclay") || f("uclay_0")) return d(4556.25, h(7290))/T*g(r(2, h(7290)));
    if (f("uclay_1")) return d(91125, h(7290))/T*g(r(2, h(7290)));
    if (f("clay") || f("clay_0")) return d(13668.75, h(21870))/T*g(r(2, h(21870)));
    if (f("clay_1")) return d(273375, h(21870))/T*g(r(2, h(21870)));
    if (f("qclay") || f("qclay_0")) return d(41006.25, h(65610))/T*g(r(2, h(65610)));
    if (f("qclay_1")) return d(820125, h(65610))/T*g(r(2, h(65610)));

    if (f("mconch")) return d(3402, h(3888))/T*g(r(3.5, h(3888)));
    if (f("uconch")) return d(10206, h(11664))/T*g(r(3.5, h(11664)));
    if (f("conch")) return d(30618, h(34992))/T*g(r(3.5, h(34992)));
    if (f("qconch")) return d(91854, h(104976))/T*g(r(3.5, h(104976)));

    if (f("mtentacle")) return d(4860, h(7290))/T*g(r(3.5, h(7290)));
    if (f("utentacle")) return d(14580, h(21870))/T*g(r(3.5, h(21870)));
    if (f("tentacle")) return d(43740, h(65610))/T*g(r(3.5, h(65610)));
    if (f("qtentacle")) return d(131220, h(196830))/T*g(r(3.5, h(196830)));

    if (f("mpistol_0")) return d(1458, h(2916))/T*g(hr(2.2, h(2916)));
    if (f("upistol_0")) return d(4374, h(8748))/T*g(hr(2.2, h(8748)));
    if (f("pistol_0")) return d(13122, h(26244))/T*g(hr(2.2, h(26244)));
    if (f("qpistol_0")) return d(39366, h(78732))/T*g(hr(2.2, h(78732)));
    if (f("mpistol") || f("mpistol_1")) return Math.max(0, 7776 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("upistol") || f("upistol_1")) return Math.max(0, 23328 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("pistol") || f("pistol_1")) return Math.max(0, 69984 * dmgMult - ea) * dodgeMult / 0.5;
    if (f("qpistol") || f("qpistol_1")) return Math.max(0, 209952 * dmgMult - ea) * dodgeMult / 0.5;

    if (f("mink")) return d(4131, h(1701))/T*g(r(3, h(1701)));
    if (f("uink")) return d(12393, h(5103))/T*g(r(3, h(5103)));
    if (f("ink")) return d(37179, h(15309))/T*g(r(3, h(15309)));
    if (f("qink")) return d(111537, h(45927))/T*g(r(3, h(45927)));

    if (f("mcog")) return d(4617, h(3159))/T*g(r(2.5, h(3159)));
    if (f("ucog")) return d(13851, h(9477))/T*g(r(2.5, h(9477)));
    if (f("cog")) return d(41553, h(28431))/T*g(r(2.5, h(28431)));
    if (f("qcog")) return d(124659, h(85293))/T*g(r(2.5, h(85293)));

    if (f("mcoin")) return d(3645, h(2430))/T*g(r(2.5, h(2430)));
    if (f("ucoin")) return d(10935, h(7290))/T*g(r(2.5, h(7290)));
    if (f("coin")) return d(32805, h(21870))/T*g(r(2.5, h(21870)));
    if (f("qcoin")) return d(98415, h(65610))/T*g(r(2.5, h(65610)));

    if (f("mcoral")) return d(2673*3/7)/T*g((r(1.5)+0.08))*7;
    if (f("ucoral")) return d(8019*3/7)/T*g((r(1.5)+0.08))*7;
    if (f("coral")) return d(24057*3/7)/T*g((r(1.5)+0.08))*7;
    if (f("qcoral")) return d(72171*3/7)/T*g((r(1.5)+0.08))*7;

    if (f("mcorn")) return d(1944, h(48600))/T*g(r(7, h(48600)));
    if (f("ucorn")) return d(5832, h(145800))/T*g(r(7, h(145800)));
    if (f("corn")) return d(17496, h(437400))/T*g(r(7, h(437400)));
    if (f("qcorn")) return d(52488, h(1312200))/T*g(r(7, h(1312200)));

    if (f("mdandelion")) return d(810, h(648))/T*g(r(1, h(648)))*(3+dup);
    if (f("udandelion")) return d(2430, h(1944))/T*g(r(1, h(1944)))*(3+dup);
    if (f("dandelion")) return d(7290, h(5832))/T*g(r(1, h(5832)))*(3+dup);
    if (f("qdandelion")) return d(21870, h(17496))/T*g(r(1, h(17496)))*(3+dup);

    if (f("mdice")) return d(2430*(2.7+1.36*luck), h(2430))/T*g(r(2.5, h(2430)));
    if (f("udice")) return d(7290*(2.7+1.36*luck), h(7290))/T*g(r(2.5, h(7290)));
    if (f("dice")) return d(21870*(2.7+1.36*luck), h(21870))/T*g(r(2.5, h(21870)));
    if (f("qdice")) return d(65610*(2.7+1.36*luck), h(65610))/T*g(r(2.5, h(65610)));

    if (f("mdomino")) return (d(0, h(3888))*7+d(243, h(3888))+d(243*2, h(3888))+d(243*3, h(3888))+d(243*4, h(3888))*2+d(243*5, h(3888))+d(243*6, h(3888))*2+d(243*8, h(3888))+d(243*9, h(3888))+d(243*10, h(3888))+d(243*12, h(3888))*2+d(243*15, h(3888))+d(243*16, h(3888))+d(243*18, h(3888))+d(243*20, h(3888))+d(243*24, h(3888))+d(243*25, h(3888))+d(243*30, h(3888))+d(243*36, h(3888)))/T*g(r(1.0, h(3888)))/28;
    if (f("udomino")) return (d(0, h(11664))*7+d(729, h(11664))+d(729*2, h(11664))+d(729*3, h(11664))+d(729*4, h(11664))*2+d(729*5, h(11664))+d(729*6, h(11664))*2+d(729*8, h(11664))+d(729*9, h(11664))+d(729*10, h(11664))+d(729*12, h(11664))*2+d(729*15, h(11664))+d(729*16, h(11664))+d(729*18, h(11664))+d(729*20, h(11664))+d(729*24, h(11664))+d(729*25, h(11664))+d(729*30, h(11664))+d(729*36, h(11664)))/T*g(r(1.0, h(11664)))/28;
    if (f("domino")) return (d(0, h(34992))*7+d(2187, h(34992))+d(2187*2, h(34992))+d(2187*3, h(34992))+d(2187*4, h(34992))*2+d(2187*5, h(34992))+d(2187*6, h(34992))*2+d(2187*8, h(34992))+d(2187*9, h(34992))+d(2187*10, h(34992))+d(2187*12, h(34992))*2+d(2187*15, h(34992))+d(2187*16, h(34992))+d(2187*18, h(34992))+d(2187*20, h(34992))+d(2187*24, h(34992))+d(2187*25, h(34992))+d(2187*30, h(34992))+d(2187*36, h(34992)))/T*g(r(1.0, h(34992)))/28;
    if (f("qdomino")) return (d(0, h(104976))*7+d(6561, h(104976))+d(6561*2, h(104976))+d(6561*3, h(104976))+d(6561*4, h(104976))*2+d(6561*5, h(104976))+d(6561*6, h(104976))*2+d(6561*8, h(104976))+d(6561*9, h(104976))+d(6561*10, h(104976))+d(6561*12, h(104976))*2+d(6561*15, h(104976))+d(6561*16, h(104976))+d(6561*18, h(104976))+d(6561*20, h(104976))+d(6561*24, h(104976))+d(6561*25, h(104976))+d(6561*30, h(104976))+d(6561*36, h(104976)))/T*g(r(1.0, h(104976)))/28;

    if (f("mdust")) return d(1316.25, h(405))/T*g(r(0.8, h(405))*(3+dup));
    if (f("udust")) return d(3948.75, h(1215))/T*g(r(0.8, h(1215))*(3+dup));
    if (f("dust")) return d(11846.25, h(3645))/T*g(r(0.8, h(3645))*(3+dup));
    if (f("qdust")) return d(35538.75, h(10935))/T*g(r(0.8, h(10935))*(3+dup));

    if (f("magg")) return d(1458, mh(60750), "summon")/T*g(mr(60, mh(60750)))*(4+dup);
    if (f("uagg")) return d(4374, mh(182250), "summon")/T*g(mr(60, mh(182250)))*(4+dup);
    if (f("agg")) return d(13122, mh(546750), "summon")/T*g(mr(60, mh(546750)))*(4+dup);
    if (f("qagg")) return d(39366, mh(1640250), "summon")/T*g(mr(60, mh(1640250)))*(4+dup);

    if (f("mbgg")) return d(1701, mh(121500), "summon")/T*g(mr(30, mh(121500)));
    if (f("ubgg")) return d(5103, mh(364500), "summon")/T*g(mr(30, mh(364500)));
    if (f("bgg")) return d(15309, mh(1093500), "summon")/T*g(mr(30, mh(1093500)));
    if (f("qbgg")) return d(45927, mh(3280500), "summon")/T*g(mr(30, mh(3280500)));

    if (f("mfang")) return d(3645)/T*g(r(3.5));
    if (f("ufang")) return d(10935)/T*g(r(3.5));
    if (f("fang")) return d(32805)/T*g(r(3.5));
    if (f("qfang")) return d(98415)/T*g(r(3.5));

    if (f("mfaster")) return d(2916, h(1215))/T*g(r(2.5, h(1215)));
    if (f("ufaster")) return d(8748, h(3645))/T*g(r(2.5, h(3645)));
    if (f("faster")) return d(26244, h(10935))/T*g(r(2.5, h(10935)));
    if (f("qfaster")) return d(78732, h(32805))/T*g(r(2.5, h(32805)));

    if (f("mfragment")) return d(243, h(243))/T*g(r(10, h(243)));
    if (f("ufragment")) return d(364.5, h(364.5))/T*g(r(10, h(364.5)))*2;
    if (f("fragment")) return d(729, h(729))/T*g(r(10, h(729)))*3;
    if (f("tfragment")) return d(2187, h(2187))/T*g(r(10, h(2187)))*3;
    if (f("qmjolnir")) return d(328050, h(328050), "lightning")/T*g(r(8, h(328050)));

    if (f("mglass")) return d(5346)/T*g(1);
    if (f("uglass")) return d(16038)/T*g(1);
    if (f("glass")) return d(48114)/T*g(1);
    if (f("qglass")) return d(144342)/T*g(1);

    if (f("mgrapes") || f("mgrapes_0")) return d(911.25, h(1215))/T*g(r(1.5, h(1215)));
    if (f("mgrapes_1") || f("mgrapes_2") || f("mgrapes_3") || f("mgrapes_4") || f("mgrapes_5") || f("mgrapes_6")) return d(911.25, h(1215))/T*g(r(1.5, h(1215)+0.5))*t()+(6075/0.7)*poison*(t()-1)*poMult;
    if (f("ugrapes") || f("ugrapes_0")) return d(2733.75, h(3645))/T*g(r(1.5, h(3645)));
    if (f("ugrapes_1") || f("ugrapes_2") || f("ugrapes_3") || f("ugrapes_4") || f("ugrapes_5") || f("ugrapes_6")) return d(2733.75, h(3645))/T*g(r(1.5, h(3645)+0.5))*t()+(18225/0.7)*poison*(t()-1)*poMult;
    if (f("grapes") || f("grapes_0")) return d(8201.25, h(10935))/T*g(r(1.5, h(10935)));
    if (f("grapes_1") || f("grapes_2") || f("grapes_3") || f("grapes_4") || f("grapes_5") || f("grapes_6")) return d(8201.25, h(10935))/T*g(r(1.5, h(10935)+0.5))*t()+(54675/0.7)*poison*(t()-1)*poMult;
    if (f("qgrapes") || f("qgrapes_0")) return d(24603.75, h(32805))/T*g(r(1.5, h(32805)));
    if (f("qgrapes_1") || f("qgrapes_2") || f("qgrapes_3") || f("qgrapes_4") || f("qgrapes_5") || f("qgrapes_6")) return d(24603.75, h(32805))/T*g(r(1.5, h(32805)+0.5))*t()+(164025/0.7)*poison*(t()-1)*poMult;

    if (f("mheavy")) return d(3159, h(36450))/T*g(r(10, h(36450)));
    if (f("uheavy")) return d(9477, h(109350))/T*g(r(10, h(109350)));
    if (f("heavy")) return d(28431, h(328050))/T*g(r(10, h(328050)));
    if (f("qheavy")) return d(85293, h(984150))/T*g(r(10, h(984150)));

    if (is_flower === "y") {
        if (f("miris")) return d(1215/2, h(1215))/T*g(r(4, h(1215)));
        if (f("uiris")) return d(3645/2, h(3645))/T*g(r(4, h(3645)));
        if (f("iris")) return d(10935/2, h(10935))/T*g(r(4, h(10935)));
        if (f("qiris")) return d(32805/2, h(32805))/T*g(r(4, h(32805)));
    }
    if (f("miris")) return d(1215, h(1215))/T*g(r(4, h(1215)));
    if (f("uiris")) return d(3645, h(3645))/T*g(r(4, h(3645)));
    if (f("iris")) return d(10935, h(10935))/T*g(r(4, h(10935)));
    if (f("qiris")) return d(32805, h(32805))/T*g(r(4, h(32805)));

    if (f("mjelly")) return d(2430, h(2430))/T*g(hr(10, h(2430)));
    if (f("ujelly")) return d(7290, h(7290))/T*g(hr(10, h(7290)));
    if (f("jelly")) return d(21870, h(21870))/T*g(hr(10, h(21870)));
    if (f("qjelly")) return d(65610, h(65610))/T*g(hr(10, h(65610)));

    if (f("mlaser_0")) return d(1215, h(2430))/T*g(hr(5, h(2430)));
    if (f("mlaser") || f("mlaser_1")) return 12150 * dmgMult;
    if (f("ulaser_0")) return d(3645, h(7290))/T*g(hr(5, h(7290)));
    if (f("ulaser") || f("ulaser_1")) return 36450 * dmgMult;
    if (f("laser_0")) return d(10935, h(21870))/T*g(hr(5, h(21870)));
    if (f("laser") || f("laser_1")) return 109350 * dmgMult;
    if (f("qlaser_0")) return d(32805, h(65610))/T*g(hr(5, h(65610)));
    if (f("qlaser") || f("qlaser_1")) return 328050 * dmgMult;

    if (f("mleaf") || f("mleaf(magic)")) return d(4860, h(2916))/T*g(r(1.8, h(2916)));
    if (f("uleaf") || f("uleaf(magic)")) return d(14580, h(8748))/T*g(r(1.8, h(8748)));
    if (f("leaf") || f("leaf(magic)")) return d(43740, h(26244))/T*g(r(1.8, h(26244)));
    if (f("qleaf") || f("qleaf(magic)")) return d(131220, h(78732))/T*g(r(1.8, h(78732)));

    if (f("mdl") || f("mleaf(dead)")) return d(4860, h(2916))/T*g(r(1.8/1.05, h(2916/petalhealth*(petalhealth-0.15))));
    if (f("udl") || f("uleaf(dead)")) return d(14580, h(8748))/T*g(r(1.8/1.05, h(8748/petalhealth*(petalhealth-0.3))));
    if (f("dl") || f("leaf(dead)")) return d(43740, h(26244))/T*g(r(1.8/1.05, h(26244/petalhealth*(petalhealth-0.45))));
    if (f("qdl") || f("qleaf(dead)")) return d(131220, h(78732))/T*g(r(1.8/1.05, h(78732/petalhealth*(petalhealth-0.6))));

    if (f("ugl") || f("uleaf(golden)")) return d(14580, h(8748))/T*g(r(2.5/0.825, h(8748)));
    if (f("gl") || f("leaf(golden)")) return d(43740, h(26244))/T*g(r(2.5/0.8, h(26244)));
    if (f("qgl") || f("qleaf(golden)")) return d(131220, h(78732))/T*g(r(2.5/0.775, h(78732)));

    if (f("mlentil")) return d(3159, h(2916))/T*g(r(2, h(2916)));
    if (f("ulentil")) return d(9477, h(8748))/T*g(r(2, h(8748)));
    if (f("lentil")) return d(28431, h(26244))/T*g(r(2, h(26244)));
    if (f("qlentil")) return d(85293, h(78732))/T*g(r(2, h(78732)));

    if (f("mlight")) return d(631.8, h(243))/T*g(r(0.8, h(243)))*(5+dup);
    if (f("ulight")) return d(1895.4, h(729))/T*g(r(0.8, h(729)))*(5+dup);
    if (f("light")) return d(5686.2, h(2187))/T*g(r(0.8, h(2187)))*(5+dup);
    if (f("qlight")) return d(17058.6, h(6561))/T*g(r(0.8, h(6561)))*(5+dup);

    if (f("mlightning")) return 2916*7/T*g(r(2.5))*dmgMult;
    if (petal.startsWith("mlightning_")) return 2916*t()/T*g(r(2.5))*dmgMult;
    if (f("ulightning")) return 8748*8/T*g(r(2.5))*dmgMult;
    if (petal.startsWith("ulightning_")) return 8748*t()/T*g(r(2.5))*dmgMult;
    if (f("lightning")) return 26244*9/T*g(r(2.5))*dmgMult;
    if (petal.startsWith("lightning_")) return 26244*t()/T*g(r(2.5))*dmgMult;
    if (f("qlightning")) return 78732*10/T*g(r(2.5))*dmgMult;
    if (petal.startsWith("qlightning_") || petal.startsWith("tlightning_")) return 78732*t()/T*g(r(2.5))*dmgMult;

    if (f("mmissile_0") || f("mmissile(mecha)_0")) return d(8505/5, h(486))/T*g(r(1.5, h(486)));
    if (f("mmissile") || f("mmissile_1") || f("mmissile(mecha)") || f("mmissile(mecha)_1")) return d(8505, h(486))/T*g(r(1.5, h(486))+0.5);
    if (f("umissile_0") || f("umissile(mecha)_0")) return d(25515/5, h(1458))/T*g(r(1.5, h(1458)));
    if (f("umissile") || f("umissile_1") || f("umissile(mecha)") || f("umissile(mecha)_1")) return d(25515, h(1458))/T*g(r(1.5, h(1458))+0.5);
    if (f("missile_0") || f("missile(mecha)_0")) return d(76545/5, h(4374))/T*g(r(1.5, h(4374)));
    if (f("missile") || f("missile_1") || f("missile(mecha)") || f("missile(mecha)_1")) return d(76545, h(4374))/T*g(r(1.5, h(4374))+0.5);
    if (f("qmissile_0") || f("qmissile(mecha)_0")) return d(229635/5, h(13122))/T*g(r(1.5, h(13122)));
    if (f("qmissile") || f("qmissile_1") || f("qmissile(mecha)") || f("qmissile(mecha)_1")) return d(229635, h(13122))/T*g(r(1.5, h(13122))+0.5);

    if (f("morange")) return d(2430, h(1620))/T*g(r(3.5, h(1620)))*(3+dup);
    if (f("uorange")) return d(7290, h(4860))/T*g(r(3.5, h(4860)))*(3+dup);
    if (f("orange")) return d(21870, h(14580))/T*g(r(3.5, h(14580)))*(3+dup);
    if (f("qorange")) return d(65610, h(43740))/T*g(r(3.5, h(43740)))*(3+dup);

    if (f("mpearl") || f("mpearl_0")) return d(4860, h(12150))/T*g(r(4, h(12150)));
    if (f("mpearl_1")) return d(4860, h(12150))/T*g(r(4, h(12150))+0.5);
    if (f("upearl") || f("upearl_0")) return d(14580, h(36450))/T*g(r(4, h(36450)));
    if (f("upearl_1")) return d(14580, h(36450))/T*g(r(4, h(36450))+0.5);
    if (f("pearl") || f("pearl_0")) return d(43740, h(109350))/T*g(r(4, h(109350)));
    if (f("pearl_1")) return d(43740, h(109350))/T*g(r(4, h(109350))+0.5);
    if (f("qpearl") || f("qpearl_0")) return d(131220, h(328050))/T*g(r(4, h(328050)));
    if (f("qpearl_1")) return d(131220, h(328050))/T*g(r(4, h(328050))+0.5);

    if (f("mpeas") || f("mpeas_0")) return d(4556.25, h(1215))/T*g(r(1.5, h(1215)));
    if (f("mpeas_1") || f("mpeas_2") || f("mpeas_3") || f("mpeas_4") || f("mpeas_5") || f("mpeas_6")) return d(4556.25, h(1215))/T*g(r(1.5, h(1215))+0.5)*t();
    if (f("upeas") || f("upeas_0")) return d(13668.75, h(3645))/T*g(r(1.5, h(3645)));
    if (f("upeas_1") || f("upeas_2") || f("upeas_3") || f("upeas_4") || f("upeas_5") || f("upeas_6")) return d(13668.75, h(3645))/T*g(r(1.5, h(3645))+0.5)*t();
    if (f("peas") || f("peas_0")) return d(41006.25, h(10935))/T*g(r(1.5, h(10935)));
    if (f("peas_1") || f("peas_2") || f("peas_3") || f("peas_4") || f("peas_5") || f("peas_6")) return d(41006.25, h(10935))/T*g(r(1.5, h(10935))+0.5)*t();
    if (f("qpeas") || f("qpeas_0")) return d(123018.75, h(32805))/T*g(r(1.5, h(32805)));
    if (f("qpeas_1") || f("qpeas_2") || f("qpeas_3") || f("qpeas_4") || f("qpeas_5") || f("qpeas_6")) return d(123018.75, h(32805))/T*g(r(1.5, h(32805))+0.5)*t();

    if (f("mpincer")) return d(1215, h(1215))/T*g(r(2.5, h(1215)));
    if (f("upincer")) return d(3645, h(3645))/T*g(r(2.5, h(3645)));
    if (f("pincer")) return d(10935, h(10935))/T*g(r(2.5, h(10935)));
    if (f("qpincer")) return d(32805, h(32805))/T*g(r(2.5, h(32805)));

    if (f("mpollen_0")) return d(3847.5, h(405))/T*g(r(2, h(405)))*(3+dup);
    if (f("mpollen") || f("mpollen_1")) return d(3847.5, h(405))/T*g(r(2, h(405))+0.5)*(3+dup);
    if (f("upollen_0")) return d(11542.5, h(1215))/T*g(r(2, h(1215)))*(3+dup);
    if (f("upollen") || f("upollen_1")) return d(11542.5, h(1215))/T*g(r(2, h(1215))+0.5)*(3+dup);
    if (f("pollen_0")) return d(34627.5, h(3645))/T*g(r(2, h(3645)))*(3+dup);
    if (f("pollen") || f("pollen_1")) return d(34627.5, h(3645))/T*g(r(2, h(3645))+0.5)*(3+dup);
    if (f("qpollen_0")) return d(103882.5, h(10935))/T*g(r(2, h(10935)))*(3+dup);
    if (f("qpollen") || f("qpollen_1")) return d(103882.5, h(10935))/T*g(r(2, h(10935))+0.5)*(3+dup);

    if (f("mprivet")) return poisond*0.2/T*g(r(4*0.7**5))*poMult;
    if (f("uprivet")) return poisond*0.2/T*g(r(4*0.7**6))*poMult;
    if (f("privet")) return poisond*0.2/T*g(r(4*0.7**7))*poMult;
    if (f("qprivet")) return poisond*0.2/T*g(r(4*0.7**8))*poMult;

    if (f("mrice")) return d(972, h(243))/T*g(r(0.05, h(243)));
    if (f("urice")) return d(2916, h(729))/T*g(r(0.05, h(729)));
    if (f("rice")) return d(8748, h(2187))/T*g(r(0.05, h(2187)));
    if (f("qrice")) return d(26244, h(6561))/T*g(r(0.05, h(6561)));

    if (f("mrock")) return d(5346, h(7290))/T*g(r(3, h(7290)));
    if (f("urock")) return d(16038, h(21870))/T*g(r(3, h(21870)));
    if (f("rock")) return d(48114, h(65610))/T*g(r(3, h(65610)));
    if (f("qrock")) return d(144342, h(196830))/T*g(r(3, h(196830)));

    if (f("msand")) return d(1518.75, h(303.75))/T*g(r(1.5, h(303.75)))*(4+dup);
    if (f("usand")) return d(4556.25, h(911.25))/T*g(r(1.5, h(911.25)))*(4+dup);
    if (f("sand")) return d(13668.75, h(2733.75))/T*g(r(1.5, h(2733.75)))*(4+dup);
    if (f("qsand")) return d(41006.25, h(8201.25))/T*g(r(1.5, h(8201.25)))*(4+dup);

    if (f("msawblade")) return d(9234, h(6075))/T*g(r(2.5, h(6075)));
    if (f("usawblade")) return d(27702, h(18225))/T*g(r(2.5, h(18225)));
    if (f("sawblade")) return d(83106, h(54675))/T*g(r(2.5, h(54675)));
    if (f("qsawblade")) return d(249318, h(164025))/T*g(r(2.5, h(164025)));

    if (f("msquare")) return d(2430, mh(110565), "summon", 194.4)/mr(60, mh(110565));
    if (f("usquare")) return d(7290, mh(5103000), "summon", 583.2)/mr(120, mh(5103000));
    if (f("square")) return d(21870, mh(153090000), "summon", 583.2)/mr(600, mh(153090000));
    if (f("qsquare")) return d(65610, mh(918540032), "summon", 583.2)/mr(3600, mh(918540032));

    if (f("mstarfish")) return d(1215, h(1701))/T*g(r(1.5, h(1701)));
    if (f("ustarfish")) return d(3645, h(5103))/T*g(r(1.5, h(5103)));
    if (f("starfish")) return d(10935, h(15309))/T*g(r(1.5, h(15309)));
    if (f("qstarfish")) return d(32805, h(45927))/T*g(r(1.5, h(45927)));

    if (f("mstick")) return d(7290, mh(7290), "summon")/5*4;
    if (f("ustick")) return d(21870, mh(21870), "summon")/5*4;
    if (f("stick")) return d(65610, mh(65610), "summon")/5*4;
    if (f("qstick")) return d(196830, mh(196830), "summon")/5*4;

    if (f("mstinger")) return d(8100)/T*g(r(10))*(3+dup);
    if (f("ustinger")) return d(14580)/T*g(r(10))*(5+dup);
    if (f("stinger")) return d(43740)/T*g(r(10))*(5+dup);
    if (f("qstinger")) return d(131220)/T*g(r(10))*(5+dup);

    const thornRarity = thornRarityOf(petal);
    if (thornRarity) return d(THORN_DAMAGE[thornRarity]) / T * g(r(1) + 1.2);

    if (f("mstinger(blood)")) return d(8100)/T*g(r(7.5))*(3+dup);
    if (f("ustinger(blood)")) return d(14580)/T*g(r(7.5))*(5+dup);
    if (f("stinger(blood)")) return d(43740)/T*g(r(7.5))*(5+dup);
    if (f("qstinger(blood)")) return d(131220)/T*g(r(7.5))*(5+dup);

    if (f("mtomato_0")) return d(1518.75, h(2430))/T*g(r(2.5, h(2430)));
    if (f("mtomato") || f("mtomato_1")) return d(21262.5, h(2430))/T*g(r(2.5, h(2430))+1);
    if (f("utomato_0")) return d(4556.25, h(7290))/T*g(r(2.5, h(7290)));
    if (f("utomato") || f("utomato_1")) return d(63787.5, h(7290))/T*g(r(2.5, h(7290))+1);
    if (f("tomato_0")) return d(13668.75, h(21870))/T*g(r(2.5, h(21870)));
    if (f("tomato") || f("tomato_1")) return d(191362.5, h(21870))/T*g(r(2.5, h(21870))+1);
    if (f("qtomato_0")) return d(41006.25, h(65610))/T*g(r(2.5, h(65610)));
    if (f("qtomato") || f("qtomato_1")) return d(574087.5, h(65610))/T*g(r(2.5, h(65610))+1);

    if (f("mtriangle")) return d(1215+972*(mtri-1), h(2430))/T*g(r(2.0, h(2430)));
    if (f("utriangle")) return d(3645+2916*(utri-1), h(7290))/T*g(r(2.0, h(7290)));
    if (f("triangle")) return d(10935+8748*(tri-1), h(21870))/T*g(r(2.0, h(21870)));
    if (f("qtriangle")) return d(32805+26244*tri, h(65610))/T*g(r(2.0, h(65610)));

    if (f("muranium")) return 0;
    if (f("uuranium")) return 0;
    if (f("uranium")) return 0;
    if (f("quranium")) return 0;

    if (f("mweb(electric)")) return 1215 * dmgMult;
    if (f("uweb(electric)")) return 3645 * dmgMult;
    if (f("web(electric)")) return 10935 * dmgMult;
    if (f("qweb(electric)")) return 32805 * dmgMult;

    if (f("mwing")) return d(4860, h(2430))/T*g(r(3, h(2430)));
    if (f("uwing")) return d(14580, h(7290))/T*g(r(3, h(7290)));
    if (f("wing")) return d(43740, h(21870))/T*g(r(3, h(21870)));
    if (f("qwing")) return d(131220, h(65610))/T*g(r(3, h(65610)));

    if (f("myucca")) return d(1215, h(2430))/T*g(r(2.5, h(2430)));
    if (f("uyucca")) return d(3645, h(7290))/T*g(r(2.5, h(7290)));
    if (f("yucca")) return d(10935, h(21870))/T*g(r(2.5, h(21870)));
    if (f("qyucca")) return d(32805, h(65610))/T*g(r(2.5, h(65610)));
    return 0;
}

function analyze_for_web(build, talent, x, y, z, mode, lentildis = 0.0, rotspeed = 1.0, angle = 138.0, mobName = "", mobDmg = "", mobBody = "") {
    if (mode === "lentil" || mode === "yy") angle = 360;
    let build_arr = build.trim().split(/\s+/);
    if (build_arr.length > 20) build_arr = build_arr.slice(0, 20);

    while (true) {
        let flag = true;
        for (let i = 0; i < build_arr.length; i++) {
            let petal = build_arr[i];
            if (!petal) continue;
            if ("0123456789".includes(petal[0])) {
                flag = false;
                let times = "";
                for (let j of petal) {
                    if ("0123456789".includes(j)) times += j;
                    else break;
                }
                build_arr.splice(i, 1);
                let rep = Math.min(100, parseInt(times));
                for (let j = 0; j < rep; j++) build_arr.splice(i, 0, petal.slice(times.length));
                break;
            }
        }
        if (flag) break;
    }
    // Pistol Claw 的 claw(pistol) / pistol(claw) 输入统一显示为 pistol
    build_arr = build_arr.map(p => canonicalPistolAlias(p) || p);

    let talent_arr = talent.trim().split(/\s+/);
    tp = 0;
    try {
        const loadoutVal = talent_arr[0] || "-";
        const phVal = talent_arr[1] || "-";
        const reloadVal = talent_arr[2] || "-";
        const dupVal0 = talent_arr[3] || "-";
        const summonVal = talent_arr[4] || "-";
        const luckVal = talent_arr[5] || "-";
        const poisonVal = talent_arr[6] || "-";
        const cpoisonVal0 = talent_arr[7] || "-";
        const rotVal = talent_arr[8] || "-";
        const healthVal = talent_arr[9] || "-";
        const scVal0 = talent_arr[10] || "-";
        const anteVal0 = talent_arr[11] || "-";
        const reachVal0 = talent_arr[12] || "-";
        const magnetismVal0 = talent_arr[13] || "-";
        const medicVal = talent_arr[14] || "-";
        const sharpVal = talent_arr[15] || "-";
        const bodytoxVal0 = talent_arr[16] || "-";

        // 前提关系：不满足时按 - 处理
        const loadoutRank = LOADOUT_TALENT_LEVELS.indexOf(loadoutVal);
        const poisonRank = POISON_TALENT_LEVELS.indexOf(poisonVal);
        const sharpRank = SHARP_TALENT_LEVELS.indexOf(sharpVal);
        const cpoisonVal = poisonRank >= POISON_TALENT_LEVELS.indexOf("Un") ? cpoisonVal0 : "-";
        const dupVal = loadoutRank >= LOADOUT_TALENT_LEVELS.indexOf("E") ? dupVal0 : "-";
        const anteVal = loadoutRank >= LOADOUT_TALENT_LEVELS.indexOf("C") ? anteVal0 : "-";
        const reachVal = loadoutRank >= LOADOUT_TALENT_LEVELS.indexOf("Un") ? reachVal0 : "-";
        const magnetismVal = loadoutRank >= LOADOUT_TALENT_LEVELS.indexOf("L") ? magnetismVal0 : "-";
        const scVal = HEALTH_TALENT_LEVELS.indexOf(healthVal) >= HEALTH_TALENT_LEVELS.indexOf("R") ? scVal0 : "-";
        const bodytoxVal = sharpRank >= SHARP_TALENT_LEVELS.indexOf("M") ? bodytoxVal0 : "-";

        petalhealth = ph_buff[phVal];
        reload = reload_buff[reloadVal];
        summoner = summoner_buff[summonVal];
        luck = luck_buff[luckVal];
        poison = poison_buff[poisonVal] * cpoison_buff[cpoisonVal];
        dup = dup_buff[dupVal];
        rot = 2.5 + rot_buff[rotVal];

        tp += loadout_tp[loadoutVal] || 0;
        tp += ph_tp[phVal] || 0;
        tp += reload_tp[reloadVal] || 0;
        tp += summoner_tp[summonVal] || 0;
        tp += luck_tp[luckVal] || 0;
        tp += poison_tp[poisonVal] || 0;
        tp += cpoison_tp[cpoisonVal] || 0;
        tp += dup_tp[dupVal] || 0;
        tp += rot_tp[rotVal] || 0;
        tp += health_tp[healthVal] || 0;
        tp += sc_tp[scVal] || 0;
        tp += medic_tp[medicVal] || 0;
        tp += ante_tp[anteVal] || 0;
        tp += reach_tp[reachVal] || 0;
        tp += magnetism_tp[magnetismVal] || 0;
        tp += sharp_tp[sharpVal] || 0;
        tp += bodytox_tp[bodytoxVal] || 0;
    } catch (e) {
        return { error: "输入有误（talent长度或内容错误）！" };
    }

    let firstSlotExtra = 0;
    if (dup === 3) {
        // Sdup / Etdup：保留 Udup 的全局子瓣加成，额外 +1 子瓣只作用于第一个槽位
        dup = 2;
        const firstPetal = build_arr[0];
        if (firstPetal) {
            const allowHighRarity = talent_arr[3] === "Et";
            if (allowHighRarity || !isHighRarityPetalToken(firstPetal)) {
                if (isDupCopyBlockedPetal(firstPetal)) {
                    // fragment / coral / clover / salt 等首槽位不可被复制
                } else if (isMultiSubpetalPetal(firstPetal)) {
                    firstSlotExtra = 1;
                } else {
                    build_arr.unshift(firstPetal);
                }
            }
        }
    }
    ed = x;
    ea = y;
    is_flower = z;
    dis = lentildis;

    // v3.0.0：属性优先取界面选择框；未传时再按生物名解析；都没有则 Normal / Normal
    const mobT = mobTypesOf(mobName);
    mobBodyType = BODY_TYPE_NAMES.indexOf(mobBody) !== -1 ? mobBody : mobT[0];
    mobAtkType = DAMAGE_TYPE_NAMES.indexOf(mobDmg) !== -1 ? mobDmg : mobT[1];
    poMult = TYPE_MULT.Poison[mobBodyType];

    // Fly：60% 闪避非 Lightning / Poison 的花瓣伤害（DPS 按 ×0.4 计）
    const mobKey = normTypeKey(mobName);
    const isFlyTarget = /^(?:[musq])?fly$/.test(mobKey);

    const hasExact = (arr, base) => arr.some(p => p === base || p === 's' + base || p.startsWith(base + '_') || p.startsWith('s' + base + '_'));

    if (hasExact(build_arr, "qbur") || hasExact(build_arr, "tbur")) ea -= 9841.5;
    else if (hasExact(build_arr, "bur")) ea -= 3280.5;
    else if (hasExact(build_arr, "ubur")) ea -= 1093.5;
    else if (hasExact(build_arr, "mbur")) ea -= 364.5;

    // Ink：存在任意稀有度 ink 时生物体伤 -20%，多个 ink 只生效一次
    if (["ink", "mink", "uink", "qink", "tink"].some(base => hasExact(build_arr, base))) ed *= 0.8;

    if (hasExact(build_arr, "qclover") || hasExact(build_arr, "tclover")) luck += 0.9;
    else if (hasExact(build_arr, "clover")) luck += 0.8;
    else if (hasExact(build_arr, "uclover")) luck += 0.7;
    else if (hasExact(build_arr, "mclover")) luck += 0.6;

    rot += build_arr.filter(p => p === "mfaster" || p === "mfaster_").length * 1.5;
    rot += build_arr.filter(p => p === "ufaster" || p === "ufaster_").length * 1.7;
    rot += build_arr.filter(p => p === "faster" || p === "faster_" || p === "sfaster" || p === "sfaster_").length * 1.9;
    rot += build_arr.filter(p => p === "qfaster" || p === "qfaster_" || p === "tfaster" || p === "tfaster_").length * 2.1;

    let rot_tmp = rot;
    rot *= 0.3 + rotspeed * 0.7;
    T = 2 * Math.PI / rot;

    mdl = build_arr.filter(p => p === "mdl" || p === "mleaf(dead)" || p === "mdl_" || p === "mleaf(dead)_").length;
    udl = build_arr.filter(p => p === "udl" || p === "uleaf(dead)" || p === "udl_" || p === "uleaf(dead)_").length;
    dl = build_arr.filter(p => p === "dl" || p === "sdl" || p === "leaf(dead)" || p === "sleaf(dead)" || p === "dl_" || p === "sdl_" || p === "leaf(dead)_" || p === "sleaf(dead)_").length;
    qdl = build_arr.filter(p => p === "qdl" || p === "qleaf(dead)" || p === "qdl_" || p === "qleaf(dead)_" || p === "tdl" || p === "tleaf(dead)" || p === "tdl_" || p === "tleaf(dead)_").length;
    ugl = build_arr.filter(p => p === "ugl" || p === "uleaf(golden)" || p === "ugl_" || p === "uleaf(golden)_").length;
    gl = build_arr.filter(p => p === "gl" || p === "sgl" || p === "leaf(golden)" || p === "sleaf(golden)" || p === "gl_" || p === "sgl_" || p === "leaf(golden)_" || p === "sleaf(golden)_").length;
    qgl = build_arr.filter(p => p === "qgl" || p === "qleaf(golden)" || p === "qgl_" || p === "qleaf(golden)_" || p === "tgl" || p === "tleaf(golden)" || p === "tgl_" || p === "tleaf(golden)_").length;

    let hasPetal = (base) => build_arr.some(p => p === base || p === 's' + base || p.startsWith(base + '_') || p.startsWith('s' + base + '_'));

    poisond = 0;
    if (hasPetal("mgrapes")) poisond = Math.max(poisond, 6075/0.7);
    if (hasPetal("ugrapes")) poisond = Math.max(poisond, 18225/0.7);
    if (hasPetal("grapes")) poisond = Math.max(poisond, 54675/0.7);
    if (hasPetal("qgrapes") || hasPetal("tgrapes")) poisond = Math.max(poisond, 164025/0.7);
    if (is_flower === "y") {
        if (hasPetal("miris")) poisond = Math.max(poisond, 5670/2);
        if (hasPetal("uiris")) poisond = Math.max(poisond, 17010/2);
        if (hasPetal("iris")) poisond = Math.max(poisond, 51030/2);
        if (hasPetal("qiris") || hasPetal("tiris")) poisond = Math.max(poisond, 153090/2);
    } else {
        if (hasPetal("miris")) poisond = Math.max(poisond, 5670);
        if (hasPetal("uiris")) poisond = Math.max(poisond, 17010);
        if (hasPetal("iris")) poisond = Math.max(poisond, 51030);
        if (hasPetal("qiris") || hasPetal("tiris")) poisond = Math.max(poisond, 153090);
    }
    if (hasPetal("mpincer")) poisond = Math.max(poisond, 4860);
    if (hasPetal("upincer")) poisond = Math.max(poisond, 14580);
    if (hasPetal("pincer")) poisond = Math.max(poisond, 43740);
    if (hasPetal("qpincer") || hasPetal("tpincer")) poisond = Math.max(poisond, 131220);
    if (is_flower === "y") {
        if (hasPetal("muranium")) poisond = Math.max(poisond, 12150/4);
        if (hasPetal("uuranium")) poisond = Math.max(poisond, 36450/4);
        if (hasPetal("uranium")) poisond = Math.max(poisond, 109350/4);
        if (hasPetal("quranium") || hasPetal("turanium")) poisond = Math.max(poisond, 328050/4);
    } else {
        if (hasPetal("muranium")) poisond = Math.max(poisond, 12150);
        if (hasPetal("uuranium")) poisond = Math.max(poisond, 36450);
        if (hasPetal("uranium")) poisond = Math.max(poisond, 109350);
        if (hasPetal("quranium") || hasPetal("turanium")) poisond = Math.max(poisond, 328050);
    }
    poisond *= poison;

    mtri = build_arr.filter(p => p === "mtriangle" || p === "mtriangle_").length;
    utri = build_arr.filter(p => p === "utriangle" || p === "utriangle_").length;
    tri = build_arr.filter(p => p === "triangle" || p === "striangle" || p === "triangle_" || p === "striangle_").length;

    let dps_vals = [];
    let builds = [];
    let build_types = [];
    let build_bodies = [];
    let build_subpetals = [];
    build_arr = build_arr.filter(p => p);

    const baseDup = dup;
    for (let petalIndex = 0; petalIndex < build_arr.length; petalIndex++) {
        const petal = build_arr[petalIndex];
        dup = baseDup + ((petalIndex === 0 && firstSlotExtra) ? 1 : 0);
        const pt = petalTypesOf(petal);
        dmgMult = TYPE_MULT[pt[0]][mobBodyType];
        takenMult = TYPE_MULT[mobAtkType][pt[1]];
        dodgeMult = (isFlyTarget && pt[0] !== "Lightning" && pt[0] !== "Poison") ? 0.4 : 1;
        builds.push(petal);
        build_types.push(pt[0]);
        build_bodies.push(petalHasDurabilityDisplay(petal) ? pt[1] : "");
        const subCount = petalSubpetalCount(petal, dup);
        build_subpetals.push(subCount === null ? 0 : subCount);
        if (mode === "lentil" || mode === "yy") {
            dps_vals.push(cal(petal));
        } else if (mode === "wheel") {
            dps_vals.push(calw(petal, angle));
        } else {
            dps_vals.push(0);
        }
    }
    dup = baseDup;

    if (poisond !== 0 && !isNaN(poisond)) {
        builds.push("poison");
        build_types.push("Poison");
        build_bodies.push("");
        build_subpetals.push(0);
        dps_vals.push(poisond * poMult);
    }

    let total = dps_vals.reduce((a, b) => a + b, 0);
    let period = null;
    if (mode === "wheel") {
        period = {
            base: trimNum(rot_tmp),
            speed: trimNum(rotspeed),
            value: (2 * Math.PI / rot).toFixed(3)
        };
    }

    return {
        builds: builds,
        types: build_types,
        bodies: build_bodies,
        subpetals: build_subpetals,
        dps: dps_vals.map(String),
        total: total.toString(),
        period: period
    };
}