/* 第叁闸门
   纯静态页，无框架、无 CDN、无 API；数据内联为 JS 对象。
   全部字段、按键、文本口径对齐设计定稿。 */

/* ---------- 平衡参数 ---------- */
const TUNE = {
  extremeBase: .06, extremeCap: .20, extremeStep: .005,
  tensionBase: .08, tensionStep: .015, tensionCap: .48,
  outEntityRate: .06, phonePerShift: 2,
  returnChance: .32, bias: .14, issueBase: .10, normalOver: .05, overExtra: .10,
  diffPush: .16, diffPushDirective: .45,
  conflictChance: .14,
  flips: 3, flipsCap: 5,
  pendingCap: 6,
  wage: 400, shiftPerWeek: 7, fine: 80, reputePerShift: 2,
  giftChance: .15, giftsPerCycle: 2,
  giftBy: { 沈砚:3000, 陆叙:2600, 祁野:2200, 林屿:1800, 许致:1800, 周循:1800, 晏照:4000, 江予:1200 },
  eventChance: .5,
  romanceChance: { 接待:1, 联系:1, 随机:.35, 取件:.3, 结算后:.4, 天气日:.45 },
  romancePerShift: 2,
};

/* ---------- 商品小图标：24 个内联 SVG 图形，按品类复用，无外部资源 ---------- */
const ICON = {
  scan:'<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="5"/><path d="M16 2v6M16 24v6M2 16h6M24 16h6"/><circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/>',
  chip:'<path d="M16 4l10 12-10 12L6 16z"/><path d="M11 16h10M16 11v10"/><path d="M9 8H4M9 24H4M23 8h5M23 24h5"/>',
  shield:'<path d="M16 3l11 4v9c0 7-5 11-11 13-6-2-11-6-11-13V7z"/><path d="M11 16l3.5 3.5L21 12"/>',
  lens:'<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="4"/><path d="M16 5v4M16 23v4M5 16h4M23 16h4"/>',
  wave:'<path d="M3 16h4l3-7 4 14 3-10 3 5h9"/><path d="M3 24h26"/>',
  battery:'<rect x="4" y="10" width="22" height="13" rx="1"/><path d="M26 14h3v5h-3M8 13h6v7H8z"/><path d="M18 13h4v7h-4"/>',
  lock:'<rect x="6" y="14" width="20" height="15" rx="2"/><path d="M11 14V9a5 5 0 0 1 10 0v5"/><circle cx="16" cy="21" r="2"/>',
  grid:'<rect x="4" y="4" width="24" height="24" rx="1"/><path d="M4 12h24M4 20h24M12 4v24M20 4v24"/>',
  cup:'<path d="M7 11h16l-2 16H9z"/><path d="M22 13h3a3 3 0 0 1 0 6h-3"/><path d="M12 4c0 2 2 2 2 4M17 3c0 2 2 2 2 4"/>',
  meal:'<rect x="4" y="10" width="24" height="17" rx="2"/><path d="M4 16h24M16 10v17"/><path d="M8 6h16l-2 4"/>',
  pill:'<path d="M12 3h8M13 3v6l-5 8v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V17l-5-8V3"/><path d="M9 19h14"/><circle cx="16" cy="23" r="1.5" fill="currentColor" stroke="none"/>',
  tea:'<path d="M6 12h18v8a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z"/><path d="M24 14h3a3 3 0 0 1 0 6h-3"/><path d="M11 8c0 2 2 2 2 4M18 8c0 2 2 2 2 4"/>',
  bottle:'<path d="M13 3h6M14 3v6l-3 5v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V14l-3-5V3"/><path d="M11 19h10"/><path d="M14 23h4"/>',
  kit:'<rect x="4" y="9" width="24" height="19" rx="2"/><path d="M12 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/><path d="M16 14v8M12 18h8"/>',
  blanket:'<path d="M5 12c4-4 8-4 11 0s7 4 11 0v14c-4 4-8 4-11 0s-7-4-11 0z"/><path d="M5 19c4 4 8 4 11 0s7-4 11 0"/><path d="M10 8v18M22 8v18"/>',
  lamp:'<path d="M8 14h16l-4-8H12z"/><path d="M16 14v6M12 24h8M16 20v4"/><path d="M6 27l-2 2M26 27l2 2M16 3v2"/>',
  twin:'<path d="M5 10h9l-1 17H6z"/><path d="M19 10h9l-1 17h-7z"/><path d="M14 12h3a2 2 0 0 1 0 4h-3M5 6h9M19 6h9"/>',
  cushion:'<rect x="5" y="8" width="22" height="18" rx="4"/><path d="M9 12l14 10M23 12L9 22"/>',
  box:'<path d="M4 11l12-6 12 6v15l-12 3-12-3z"/><path d="M4 11l12 6 12-6M16 17v12"/>',
  clock:'<circle cx="16" cy="16" r="12"/><path d="M16 8v8l6 4"/>',
  book:'<rect x="6" y="3" width="20" height="26" rx="1"/><path d="M10 9h12M10 14h12M6 22h20" stroke-dasharray="3 2"/><path d="M10 26h8"/>',
  stamp:'<path d="M12 4h8v6h-8zM10 10h12l2 5H8z"/><rect x="5" y="18" width="22" height="9" rx="1"/><path d="M9 23h14"/>',
  folder:'<rect x="6" y="7" width="20" height="22" rx="1"/><path d="M12 3h8v6h-8z"/><path d="M10 15h12M10 20h12M10 25h8"/>',
  ruler:'<rect x="3" y="12" width="26" height="9" rx="1"/><path d="M8 12v4M13 12v5M18 12v4M23 12v5"/>',
  pen:'<path d="M6 26l2-6L22 6l4 4L12 24z"/><path d="M19 9l4 4M6 26h6"/>',
};
const goodsIcon = g => `<svg class="goods-ico" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[g.icon] || ICON.box}</svg>`;

/* ---------- 内容池 ---------- */
const POOL = {
  zones: ['丙柒', '乙贰', '甲壹', '丁肆'],
  family: ['陈','周','林','许','何','苏','叶','孟','方','邓','顾','沈','陆','祁','晏','江'],
  given: ['枝','棉','沅','禾','柯','照','予','屿','叙','循','砚','棠','杳','澈','桢','芩','屿之','南'],
  stamps: ['样式甲','样式乙','样式丙'],
  signs: ['样本甲','样本乙','样本丙'],
  issues: ['十二年三月','十二年七月','十二年十一月','十三年三月','十三年七月'],
  changes: ['无变更','迁入','更名','搬出','移送收容'],
  reasons: ['配给领取','值班调换','医疗复查','外闸检修','亲属探访','物资押送'],
  returns: ['本班末','下一班','当日申时','当日酉时'],

  directives: [
    { rule:'valid',     text:'核身份证件有效期；过期的复核扣留' },
    { rule:'seam',      text:'核出楼申请单两联骑缝；不齐的复核扣留' },
    { rule:'stubShift', text:'核回楼核验单盖章班次；对不上的复核扣留' },
    { rule:'sign',      text:'核签名样本与居民联签名字样；不符的复核扣留' },
    { rule:'over',      text:'全身扫描越界两行以上者复核扣留' },
    { rule:'diff',      text:'出入差值超官方阈值者上报收容局' },
    { rule:'register',  text:'《居民变更记录》不在册者复核扣留' },
  ],
  fragments: [
    '太阳风暴后第十三年，编号册子仍在增补',
    '管理局旧班次记录里，有些处置结论和现行指令对不上',
    '类人程度最高的一档，内部文件自己都前后矛盾',
    '外闸夜间能听见风声，值班表上记作常态',
    '门禁技术保障科每旬送一次校准说明，旧说明当场作废',
    '内闸与外闸之间的通道，值班表上记作「第叁闸门」',
  ],
  extreme: ['室外预警，全日暂停通行', '耀斑残余风暴，外闸能见度低', '极端低温与电磁扰动，暂停通行'],

  entities: [
    { no:'A1', lv:'类人形·一级', look:'近乎完美拟态，无外观异常', read:'六项读数常在基线内，出入差值极小', act:'问话破绽与极细微外观差', dispose:'按现行当日指令处置', correct:'上报收容局章', w:22, over:.06 },
    { no:'A2', lv:'类人形·二级', look:'局部异常：多一颗牙、影子对不上、眨眼频率不对', read:'单项读数轻微漂移', act:'问话与签名比对', dispose:'复核扣留 / 上报收容局', correct:'上报收容局章', w:18, over:.30 },
    { no:'A3', lv:'类人形·三级', look:'明显异常：三只眼、两张嘴、关节反向', read:'多项读数越界', act:'一眼可辨', dispose:'上报收容局', correct:'上报收容局章', w:14, over:.62 },
    { no:'A4', lv:'类人形·四级', look:'奇形怪状：身体软得像水、轮廓不固定', read:'读数离散', act:'一眼可辨，未必危险', dispose:'复核扣留', correct:'复核扣留章', w:12, over:.48 },
    { no:'B1', lv:'四脚兽形·拟态', look:'拟态猫狗，随居民过关', read:'骨密度与声纹异常', act:'随行宠物核验', dispose:'上报收容局', correct:'上报收容局章', w:9, over:.42, focus:[2,3] },
    { no:'B2', lv:'四脚兽形·游荡', look:'形体不定，无害', read:'读数轻微漂移', act:'不主动接近人', dispose:'复核扣留', correct:'复核扣留章', w:8, over:.28 },
    { no:'B3', lv:'四脚兽形·玩弄', look:'类猫狗轮廓，行为反复', read:'声纹与耀斑残留异常', act:'重复出入、逗留窗口', dispose:'上报收容局', correct:'上报收容局章', w:6, over:.55, focus:[2,4] },
    { no:'B4', lv:'四脚兽形·食人', look:'类犬，口腔结构异常', read:'骨密度与介电常数越界', act:'攻击记录', dispose:'上报收容局', correct:'上报收容局章', w:5, over:.68, focus:[1,3] },
    { no:'Ω0', lv:'零号', look:'数量极少，不固定', read:'出入差值异常到不该按常规流程处理', act:'不惊动它', dispose:'静默封门、切断广播、等待收容局响应', correct:'上报收容局章', w:1, over:.72 },
  ],
  items: [
    ['瞳孔数与对称度','2 · 对称','2 · 对称'],
    ['体表介电常数','1.00','1.00 ±0.30'],
    ['声纹基频','120Hz','120Hz ±9'],
    ['骨密度','1.00','1.00 ±0.12'],
    ['耀斑电磁残留','0.00','0.00 ±0.30'],
    ['编号校验码','合','合'],
  ],
  askSets: [
    ['住址区：{z}。','外出事由：{reason}。','返回时段：{ret}。'],
    ['住址区：{z}。','外出事由：{reason}。','同行人数：一人。'],
    ['住址区：{z}。','上次出楼：上旬。','返回时段：{ret}。'],
  ],
  slip: ['答得和证件一样。','停了一下才答。','把住址区说成了邻区。','重复了一遍事由。'],
  phone: {
    out: ['家里有人接，说是家属，本人还在屋里。','家里有人接，说本人正要出门。','本人接的，说等下就下楼。'],
    back: ['家里有人接，说本人还没回来。','家里有人接，说是家属，说本人快到楼下了。'],
    odd: ['家里有人接，说本人一直在家，没出去过。','家里有人接，说这边的人早就回来了。','家里有人接，说家里那位从不这个时段出门。'],
    none: ['无人接听，只有接线音。','线路通着，没人接。'],
  },

  events: [
    { t:'收容局巡查', x:'移送执勤科到门岗核对本班上报存根，合上档案时没给结论。', tag:'巡查' },
    { t:'设备复校', x:'门禁技术保障科复校全身扫描仪，本班校准说明以新送的一份为准。', tag:'校准' },
    { t:'旧班次记录', x:'公开存档里调出几年前的处置结论，和现行指令对不上，只留了存档号。', tag:'存档' },
    { t:'未回楼查询', x:'收容局就未回楼名单发来查询，回复栏只需填班次与处置章。', tag:'挂账' },
    { t:'通缉编号', x:'屏三挂上通缉编号，管理局要求当班遇见即报，不另行通知。', tag:'通缉' },
    { t:'免检备案', x:'屏三收到一份特殊通行备案，签发章那处按现行指令核。', tag:'备案' },
    { t:'换班交接', x:'上一班交回未核销的存根簿，盖章班次空着。', tag:'交接' },
    { t:'窗外', x:'室外预警未解除，队列空着。玻璃外只有风声，室内恒温。', tag:'天气' },
  ],
  endings: {
    '被替换': '本班次起，门岗查验员签名字样与签名样本不再一致。档案已封存，不作解释。',
    '封门事故': '违规记录累计达到移送标准。结案报告附本班全部盖章存根，外闸封闭期间无人进出。',
    '叛逃': '最后一次放行章落在一份空白回楼核验单上。门岗查验员未再回岗。',
    '升迁': '门禁署报请晋升，批复栏写明：本班判定口径留作后续班次参照。',
    '平稳退休': '值到最后一班，章样与存根逐项对齐。调令只写了新委派，没写别的。',
  },
};

const DATA = {
  brief: {}, queue: [], residents: {}, scan: {}, reports: {}, asks: {}, slips: {},
  catalog: POOL.entities.map(e => ({ no:e.no, look:e.look, read:e.read, act:e.act, lv:e.dispose })),
  goods: [
    // 装备 10
    { cat:'装备', name:'目镜滤片', price:680, info:'收窄设备漂移范围', eff:{drift:-0.03}, icon:'lens', tier:'平价' },
    { cat:'装备', name:'值守电池组', price:620, info:'恢复体力', eff:{stamina:10}, icon:'battery', tier:'平价' },
    { cat:'装备', name:'读数滤波片', price:760, info:'收窄设备漂移范围', eff:{drift:-0.04}, icon:'grid', tier:'常规' },
    { cat:'装备', name:'便携校准棒', price:850, info:'收窄设备漂移范围', eff:{drift:-0.04}, icon:'chip', tier:'常规' },
    { cat:'装备', name:'校准补偿片', price:900, info:'收窄设备漂移范围', eff:{drift:-0.05}, icon:'chip', tier:'常规' },
    { cat:'装备', name:'声纹补偿器', price:1100, info:'收窄设备漂移范围', eff:{drift:-0.06}, icon:'wave', tier:'精良' },
    { cat:'装备', name:'扫描读数增强件', price:1200, info:'收窄设备漂移范围', eff:{drift:-0.08}, icon:'scan', tier:'精良' },
    { cat:'装备', name:'闸门锁扣', price:1400, info:'降低怀疑值', eff:{suspicion:-1}, icon:'lock', tier:'精良' },
    { cat:'装备', name:'防替换标记', price:1600, info:'降低怀疑值', eff:{suspicion:-2}, icon:'shield', tier:'精良' },
    { cat:'装备', name:'高级扫描模块', price:3200, info:'大幅收窄设备漂移范围', eff:{drift:-0.10}, icon:'scan', tier:'珍藏' },
    // 消耗品 10
    { cat:'消耗品', name:'热饮', price:48, info:'恢复体力', eff:{stamina:12}, icon:'cup', tier:'平价' },
    { cat:'消耗品', name:'电解质饮', price:70, info:'恢复体力', eff:{stamina:8}, icon:'bottle', tier:'平价' },
    { cat:'消耗品', name:'配给餐', price:80, info:'恢复体力与理智', eff:{stamina:7,sanity:3}, icon:'meal', tier:'平价' },
    { cat:'消耗品', name:'清醒片', price:90, info:'恢复理智', eff:{sanity:8}, icon:'pill', tier:'平价' },
    { cat:'消耗品', name:'热汤', price:110, info:'恢复体力与理智', eff:{stamina:10,sanity:5}, icon:'cup', tier:'常规' },
    { cat:'消耗品', name:'浓缩口粮', price:120, info:'恢复体力', eff:{stamina:18}, icon:'meal', tier:'常规' },
    { cat:'消耗品', name:'安神茶', price:130, info:'恢复理智', eff:{sanity:12}, icon:'tea', tier:'常规' },
    { cat:'消耗品', name:'镇静剂', price:160, info:'恢复理智', eff:{sanity:15}, icon:'pill', tier:'常规' },
    { cat:'消耗品', name:'夜班补给包', price:200, info:'恢复体力与理智', eff:{stamina:16,sanity:8}, icon:'box', tier:'精良' },
    { cat:'消耗品', name:'急救包', price:260, info:'大幅恢复体力与理智', eff:{stamina:20,sanity:20}, icon:'kit', tier:'精良' },
    // 生活用品 10
    { cat:'生活用品', name:'香片', price:90, info:'收进休息室柜子，缓和心理', eff:{sanity:2}, icon:'tea', tier:'平价' },
    { cat:'生活用品', name:'饮品套装', price:120, info:'收进休息室柜子', eff:{}, icon:'twin', tier:'平价' },
    { cat:'生活用品', name:'桌面托盘', price:140, info:'收进休息室柜子', eff:{}, icon:'box', tier:'平价' },
    { cat:'生活用品', name:'软垫', price:150, info:'收进休息室柜子，缓和心理', eff:{sanity:3}, icon:'cushion', tier:'常规' },
    { cat:'生活用品', name:'保暖件', price:180, info:'收进休息室柜子', eff:{}, icon:'blanket', tier:'常规' },
    { cat:'生活用品', name:'薄毯', price:210, info:'收进休息室柜子，缓和心理', eff:{sanity:4}, icon:'blanket', tier:'常规' },
    { cat:'生活用品', name:'室内灯', price:220, info:'收进休息室柜子', eff:{}, icon:'lamp', tier:'常规' },
    { cat:'生活用品', name:'储物盒', price:260, info:'收进休息室柜子', eff:{}, icon:'box', tier:'精良' },
    { cat:'生活用品', name:'挂钟', price:320, info:'收进休息室柜子', eff:{}, icon:'clock', tier:'精良' },
    { cat:'生活用品', name:'备用窗帘', price:380, info:'收进休息室柜子，缓和心理', eff:{sanity:6}, icon:'blanket', tier:'精良' },
    // 文书用品 10
    { cat:'文书用品', name:'护角', price:70, info:'补齐单据', eff:{}, icon:'folder', tier:'平价' },
    { cat:'文书用品', name:'印泥', price:90, info:'补齐印章位', eff:{}, icon:'stamp', tier:'平价' },
    { cat:'文书用品', name:'印章垫', price:100, info:'补齐印章位', eff:{}, icon:'stamp', tier:'平价' },
    { cat:'文书用品', name:'编号签', price:110, info:'补齐单据', eff:{}, icon:'ruler', tier:'平价' },
    { cat:'文书用品', name:'存根簿', price:120, info:'下一班翻档次数加一', eff:{flips:1}, icon:'book', tier:'常规' },
    { cat:'文书用品', name:'速干笔', price:130, info:'补齐单据', eff:{}, icon:'pen', tier:'常规' },
    { cat:'文书用品', name:'单据夹', price:140, info:'补齐单据', eff:{}, icon:'folder', tier:'常规' },
    { cat:'文书用品', name:'骑缝尺', price:180, info:'下一班翻档次数加一', eff:{flips:1}, icon:'ruler', tier:'精良' },
    { cat:'文书用品', name:'班次记录本', price:190, info:'下一班翻档次数加一', eff:{flips:1}, icon:'book', tier:'精良' },
    { cat:'文书用品', name:'归档盒', price:240, info:'补齐存根、单据', eff:{}, icon:'box', tier:'精良' },
  ],
  persons: [
    { name: '沈砚', job: '第叁居民基地 基地总监', node: '简报署名 / 屏三免检权限' },
    { name: '陆叙', job: '异常实体管理局 规程司 司长', node: '当日指令落款' },
    { name: '祁野', job: '特别行动组 第一处置队 队长', node: '封锁事件 / 封锁令签字栏' },
    { name: '林屿', job: '收容局 移送执勤科 执勤员', node: '上报收容局后移送单操作人栏' },
    { name: '许致', job: '管理局 身份文书处 核验官', node: '两联骑缝 / 纸档签名口径' },
    { name: '周循', job: '门禁技术保障科 全身扫描值班工程师', node: '班前简报校准说明值班号' },
    { name: '晏照', job: '文化宣传署 登记一级演艺人员', node: '屏三特殊通行备案 / 公众人物队列' },
    { name: '江予', job: 'A1（普通居民身份）', node: '普通出楼队列，身份证件姓名栏' },
  ],
  /* 已确认方向样例（沈砚），逐字照用，不增不减 */
  story: '玻璃大屏浮「有人找你」，还没点 接待，简报屏先刷了一条：本班由门禁署代班员接替，门岗查验员即刻离岗。\n队列清空，机器报告单收起，印章位锁住。玻璃外站着基地总监，没进办公区：「走吧，车在门口。」\n结束本班 灰了。回休息室 和 跟他走 亮着。',
};

/* 恋爱剧情池：每条 2–4 句，一次只弹一条，按种子轮换，本周目已读不重复。
   触发点：接待 / 联系 / 随机 / 取件 / 结算后 / 天气日；已应允才开池，八位并行。 */
DATA.romance = {
  '沈砚': [
    { t:'接待', x:'车没开。他隔着玻璃看了你一会儿，还是进来了。\n「不走了。」他说，「改成陪你。」' },
    { t:'接待', x:'他把代班通知从简报屏上撤了，自己拉开你旁边的椅子坐下。\n「这间屋子你说了算。」他看着你，「我听你的。」' },
    { t:'联系', x:'你点联系。他来得不快，进门先把门带上，走到你面前才停。\n「叫我就得过来，你知道的。」他俯身，指腹蹭过你脸侧，「别装不记得。」' },
    { t:'联系', x:'他没坐，站在你椅后，手搭上椅背，低头看你手里的章。\n「今天盖了多少次。」他声音很低，「抬头一次给我。」' },
    { t:'随机', x:'玻璃外换班的脚步声走远了，他才把视线从窗外收回来。\n「好了，没别人了。」他转身看你，「现在这间屋子归我们两个。」' },
    { t:'随机', x:'他替你把桌上散的纸理齐，指尖碰到你手背就停住了。\n「别动。」他说，「就这么待一会儿。」' },
    { t:'取件', x:'门口到货，他比你先一步接了箱子搁在柜边。\n「东西放这儿。」他回身把你拉到身前，「人先给我。」' },
    { t:'结算后', x:'结算单出来，他扫了一眼就扣过去，没让你看数字。\n「今天够了。」他握了握你的手，「剩下的明天再说，今晚不想听公事。」' },
    { t:'天气日', x:'外面白得看不见闸门，他进来时外套上带着寒气，先站暖了才碰你。\n「车在门口，不改了。」他低头，「这种天，我送你。」' },
    { t:'天气日', x:'他把窗帘拉了半边，玻璃外那片白就隔开了。\n「别看外面。」他坐到你身边，「看我就行。」' },
  ],
  '陆叙': [
    { t:'结算后', x:'简报屏暗了，他把你散的纸收齐，手覆在你手背上没挪开。\n「今天看了你很多次。」他低头，声音放轻，「你一次都没往这边看。」\n「所以我自己过来了。」拇指蹭了蹭你指节，「不用理由也行吧。」' },
    { t:'联系', x:'他没带文件，拉开你旁边椅子坐下。\n「就坐一会儿。」握了握你的手，「你在这儿，我就踏实。」' },
    { t:'接待', x:'他把新页搁下，没急着走，绕到你身侧把椅子转过来。\n「找我什么事都行。」他抬眼，「不找事也行。」' },
    { t:'联系', x:'你点联系。他来时手里还捏着一支笔，进门就搁下了。\n「写到一半。」他笑了一下，「看见你叫我，就不想写了。」' },
    { t:'随机', x:'简报屏自己暗下去，他站在旁边没去开。\n「暗着好。」他低头看你，「亮的时候你得看字，现在只能看我。」' },
    { t:'随机', x:'他把你面前摊开的册子合上，两只手按在封面上，也压住你的手。\n「别背了。」他俯下来一点，「那些字不值得你皱眉。」' },
    { t:'取件', x:'箱子送到门口，他替你拆了外层，里头是新的纸。\n「我给你带的。」他把纸推到你手边，「不过你先看我，纸不跑。」' },
    { t:'结算后', x:'他把结算单翻到背面，空白处写了你的名字，没写别的。\n「这个不用归档。」他合上，「我自己留着。」' },
    { t:'天气日', x:'外面预警，他把简报屏调到最暗，屋里只剩这一盏灯。\n「整栋楼都停了。」他挨着你坐下，「正好，没人来叫我们。」' },
  ],
  '祁野': [
    { t:'随机', x:'玻璃外清干净了，状态灯转绿。他回头把外套披到你肩上：「别怕，处理完了。」\n「刚才我比警报快。」他笑了一下，「以后也是。」' },
    { t:'联系', x:'你点联系。他把门带上，走到你面前，没坐，手撑在桌沿，把你圈在椅子和他之间。\n「今天没警报，也没别人。」他俯下来一点，声音压低，「那我就不客气了。」' },
    { t:'接待', x:'他进来先绕着办公区走了一圈，把该看的都看了，才停在你面前。\n「安全了。」他蹲下来平视你，「现在说点别的。」' },
    { t:'联系', x:'你点联系，他到得比门铃声还快，手套还没摘。\n「路上跑过来的。」他把手套扯了，掌心贴上你手背，「别笑，我怕你等。」' },
    { t:'随机', x:'外闸那边响了一阵又静了。他回来，没提刚才的事，只把你往怀里带了带。\n「结束了。」他下巴抵着你发顶，「以后这种声音，你都不用抬头。」' },
    { t:'随机', x:'他站在你和玻璃之间，一直没让开，直到状态灯全绿才转身。\n「看我。」他伸手捂了下你眼睛，又放开，「刚才那一下别记，记这个。」' },
    { t:'取件', x:'箱子他单手接了搁在门边，另一只手没松开你。\n「东西不急。」他低头，「你先把手给我。」' },
    { t:'结算后', x:'他把结算单推远，两手撑在桌沿，低头看你。\n「今天手抖过一次。」他把你那只手摊开揉了揉，「下次警报响，你喊我名字就行。」' },
    { t:'天气日', x:'外面风大得看不见路，他还是来了，进门先把门压严。\n「这种天没人能进来。」他走到你面前，「除了我。」' },
  ],
  '林屿': [
    { t:'结算后', x:'存根簿合上，他还没走，把椅子转过来面向你。\n「手给我。」他摊开你握章那只手看了看，「都压红了。别攥那么紧，有我呢。」' },
    { t:'取件', x:'他替你把箱子搁下，没走，绕到你身后，两手按上你肩膀。\n「你今天连头都没回过我一次。」他俯下来，声音贴着你耳边，「现在回一下。」\n你转头，他就势低头碰了碰你额角：「这才对。」' },
    { t:'接待', x:'他把移送单收进夹子里，没急着走，靠在桌沿看你。\n「不赶时间。」他笑，「今天可以慢一点。」' },
    { t:'联系', x:'你点联系。他来得很快，手里还拎着两杯热的，一杯直接塞你手里。\n「猜你没喝。」他挨着坐下，肩膀靠过来，「别问怎么知道的。」' },
    { t:'随机', x:'走廊里的人走空了，他才把门带上，转过身看你。\n「好了。」他走回来，指尖碰了碰你手背，「这会儿没人找你，只有我。」' },
    { t:'随机', x:'他把你面前那摞存根挪到一边，腾出桌面，手肘撑着看你。\n「别看了。」他声音放轻，「看我一会儿，不扣你分。」' },
    { t:'取件', x:'门口到货，他抢先接了，拆开看了一眼又装回去。\n「回头再收拾。」他把你从椅子上拉起来一点，「先别坐着了，脖子都僵了。」' },
    { t:'结算后', x:'结算单他替你签了收，没让你动手，然后把笔搁远。\n「今天到这儿。」他抬头看你，「剩下的时间归我。」' },
    { t:'天气日', x:'外面预警，他把外间的人打发走了，回来时手上还是热的。\n「都走了。」他把杯子搁你手心，「这屋子就我们俩，别再翻单子了。」' },
  ],
  '许致': [
    { t:'接待', x:'他把核销页放下，手指却没离开你握笔那只手，慢慢把笔抽走。\n「别写了。」他垂眼看你，「这页上全是别人的名字，我看了半天，只想写你的。」' },
    { t:'天气日', x:'外面白茫茫的，室内恒温。他陪你翻存档，翻到一半停下来。\n「整栋楼就这间亮着。」他说，「挺好，就我们两个。」' },
    { t:'联系', x:'你点联系。他来时带着一叠空白页，进门全搁在柜上没打开。\n「本来要核的。」他走到你旁边，「看见你，就不想核了。」' },
    { t:'联系', x:'他把椅子挪近了些，膝盖挨着你的，才低头看你手里的册子。\n「全是别人的字。」他伸手把册子合上，「写你的那页在我这儿，不外借。」' },
    { t:'随机', x:'纸档叠得整整齐齐，他偏把最上面那本抽走，换上一张空白的。\n「今天不核了。」他把笔递到你手里又握住，「随便写点什么，我看着。」' },
    { t:'随机', x:'他从背后把你还想翻的那叠按住，没用力。\n「够了。」他俯身，声音贴着你耳边，「你一页一页翻，我一句都没插上话。」' },
    { t:'取件', x:'箱子送到，他替你拆了，里头是新的单据夹。\n「先放着。」他把你手里的笔拿走，「今天不想看你写字，想看你抬头。」' },
    { t:'结算后', x:'结算单背面空白处多了一行他的字，不是公文格式。\n「别盖章。」他按住你拿章的手，「这页不归档。」' },
    { t:'天气日', x:'外面预警，纸档区那盏灯还亮着。他进来把其他灯都关了。\n「留这一盏就够了。」他坐到你身边，「纸不会跑，我也不会。」' },
  ],
  '周循': [
    { t:'随机', x:'屏一转绿，他没看屏，端着杯子绕到你身侧，杯壁贴了贴你手背。\n「仪器我盯着，不会吵你。」他弯腰，视线和你齐平，手撑在椅背上，「不过这一班，我眼睛没离开过你。」\n他低头靠近一点：「别躲，我又不赶时间。」' },
    { t:'联系', x:'工具箱搁在门后，没蹲去终端边。\n「今天没东西坏。」他挨着你坐下，「想你了，就过来了。」' },
    { t:'接待', x:'他从终端边直起身，走过来时还捏着校准单，进门就塞进口袋了。\n「不看了。」他低头，「你叫我，比仪器要紧。」' },
    { t:'联系', x:'你点联系。他把工具箱搁在门外才进来，怕蹭到你桌子。\n「手是干净的。」他笑着把手摊给你看，「可以牵吧。」' },
    { t:'随机', x:'屏一自己刷新了一次，他没回头看，反而伸手把你面前的报告单合上。\n「今天没有越界的行。」他说，「所以你也别皱着，看我。」' },
    { t:'随机', x:'他蹲在你椅边调了半天线，抬头时正好对上你低头。\n「别动。」他没起身，仰着脸笑，「这个角度刚好。」' },
    { t:'取件', x:'箱子送到，他接过来掂了掂，直接搁去柜子，没让你起身。\n「我去放。」他回来把手覆在你手背上试了试，「还是凉的，杯子别放太远。」' },
    { t:'结算后', x:'他把终端调到待机，屏全暗了，屋里一下静。\n「好了，没读数了。」他转过椅子面对你，「现在只剩我们说话的声音。」' },
    { t:'天气日', x:'外面预警，屏上干干净净，他把工具箱收了，没活要干。\n「今天不会有人来。」他挨着你坐下，把热杯推过来，「就我们俩，坐久点。」' },
  ],
  '晏照': [
    { t:'随机', x:'镜头散了，他把门带上，转身靠在桌沿看你。\n「外面那些人是来看我的。」他俯身，指尖挑起你一缕头发，「我进门，是来看你的。」\n「今天不营业了，只对你。」' },
    { t:'天气日', x:'外面预警，他从风里进来，先把手捂热才碰你。\n「冷不冷？」他把你手拢住，「外面那样，就更得进来了。」' },
    { t:'接待', x:'他没走特殊通道，站在普通来访位等你，递进来的是身份证件。\n「查我。」他隔着玻璃笑，「查完别放我走。」' },
    { t:'联系', x:'你点联系。他来时帽檐压得很低，进门第一件事是摘掉。\n「外面认得出我。」他俯身看你，「这儿不用藏，对吧。」' },
    { t:'随机', x:'玻璃外的灯一盏盏灭了，他没去看，只把椅子拖到你这边。\n「没人拍了。」他坐下，肩膀靠过来，「这下你躲不掉了。」' },
    { t:'随机', x:'他把备案从你桌上拿开，搁到最底下，然后低头看你。\n「那些章慢慢核。」他指尖碰了碰你手背，「先看我，我比章好看。」' },
    { t:'取件', x:'门口到货，他替你接了箱子，顺手把外头探头的人挡在玻璃外。\n「别管他们。」他回身，把箱子推到一边，「你先看看我。」' },
    { t:'结算后', x:'他把结算单翻过去，没看数字，撑着桌沿低头看你。\n「今天被看了那么多次。」他笑，「就你一次都没看我，得补。」' },
    { t:'天气日', x:'外面预警，他没带随行的人，进门先把门带上。\n「都打发走了。」他走到你面前，「这种天，谁也别来抢。」' },
  ],
  '江予': [
    { t:'天气日', x:'极端天气，队列只有他一个。他进来，指尖先在玻璃上停了停，才覆上你的手。\n「这种天没人会来。」他低声说，「所以我来。你查我的时候，慢一点。」' },
    { t:'联系', x:'你点联系，他来得很快，站得很近，也没先开口。\n「你叫我就来了。」他低头看你，「别的时候也可以叫。」' },
    { t:'接待', x:'他站在普通来访位，等你看完最后一行才往前半步。\n「不急。」他说，「你查得越慢，我越高兴。」' },
    { t:'联系', x:'你点联系。他进门时没有一点风声，像是本来就在帘子边。\n「没走远。」他把你的手拢进掌心，温度刚好，「一直都在。」' },
    { t:'随机', x:'报告单六项全在基线内，他没看那张单子，只看你。\n「机器查不出我。」他声音很轻，「你不一样，你多看一会儿就知道了。」' },
    { t:'随机', x:'他把核验单递回来，没松手，指尖和你的一起压在纸边上。\n「签得和样本一模一样。」他低头笑了一下，「可你还是翻了三遍，是不是？」' },
    { t:'取件', x:'箱子送到，他接过来搁好，回来时手还是空的。\n「不用给我什么。」他站到你身边，「你叫我来，就够了。」' },
    { t:'结算后', x:'结算单上他的那一行干干净净。他伸手把单子合上。\n「别核了。」他俯身，额头轻轻抵了一下你的，「今天我只想让你看着我。」' },
    { t:'天气日', x:'外面预警没解除，他站在窗边，没提天气，也没提外面空着。\n「整间屋子就你一个在查。」他转过身，「就我一个被查。挺好。」' },
  ],
};

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const btn = (label, act, v, opt = '') => `<button data-act="${act}" ${v !== undefined ? `data-v="${v}"` : ''} ${opt}>${label}</button>`;
const pick = (r, a) => a[Math.floor(r() * a.length)];
const num = (r, a, b) => a + Math.floor(r() * (b - a + 1));

/* ---------- 带种子的伪随机 ---------- */
function hash32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seedStr) {
  let a = hash32(seedStr);
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shiftSeed = () => `${S.seed}|${S.cycle}|${S.shift}`;
const seedCode = () => `第叁闸门-${S.seed}-${S.period}-${String(hash32(S.seed)).slice(0,4)}`;

/* ---------- 班次生成 ---------- */
const weightedEntity = r => {
  const total = POOL.entities.reduce((s, e) => s + e.w, 0);
  let x = r() * total;
  for (const e of POOL.entities) { x -= e.w; if (x <= 0) return e; }
  return POOL.entities[0];
};
function scanRows(r, entity, drift = 0, bias = 0) {
  return POOL.items.map(([k, val, base], i) => {
    let p = Math.max(.01, (entity ? entity.over : TUNE.normalOver) + drift + bias);
    if (entity?.focus?.includes(i)) p = Math.min(.95, p + .35);
    const over = r() < p;
    let v = val;
    if (over && i !== 0 && i !== 5) v = (parseFloat(val) + (r() * .9 - .2)).toFixed(2) + (k === '声纹基频' ? 'Hz' : '');
    if (over && i === 0) v = '3 · 不对称';
    if (over && i === 5) v = '不合';
    return [k, v, base, over];
  });
}
function diffOf(rows, baseline) {
  if (!baseline) return null;
  let sum = 0, n = 0;
  rows.forEach((row, i) => {
    const a = parseFloat(row[1]), b = parseFloat(baseline[i]);
    if (!isNaN(a) && !isNaN(b)) { sum += Math.abs(a - b); n++; }
  });
  const d = n ? (sum / n).toFixed(2) : '0.00';
  return [d, '0.30', (+d > .3 || rows.some(x => x[3])) ? '是' : '否'];
}

/* 挂账不积压：超出上限的最老几条转收容局查询，留痕不静默丢弃 */
function prunePending() {
  if ((S.pendingIds || []).length <= TUNE.pendingCap) return;
  const old = S.pendingIds.splice(0, S.pendingIds.length - TUNE.pendingCap);
  old.forEach(id => {
    const nm = S.roster[id]?.name || id;
    S.traces.push(`第 ${S.cycle} 周目 第 ${S.shift} 班 ${nm} 转收容局查询`);
    delete S.roster[id]; delete S.baselines[id];
    S.unreturnedList = S.unreturnedList.filter(x => x !== nm);
  });
  if (S.unreturnedList.length > TUNE.pendingCap) S.unreturnedList = S.unreturnedList.slice(-TUNE.pendingCap);
}

function applyShift(forceExtreme) {
  const r = rng(shiftSeed()), n = S.shift;
  const extreme = forceExtreme === true || r() < Math.min(TUNE.extremeCap, TUNE.extremeBase + n * TUNE.extremeStep);
  S.weather = extreme ? pick(r, POOL.extreme) : '常态，室外无预警';
  S.extreme = extreme;

  const d = (S.cycle === 1 && n === 1) ? POOL.directives[0] : pick(r, POOL.directives);
  const signer = DATA.persons[num(r, 0, 6)];
  const wanted = r() < .3 + Math.min(n, 20) * .015 ? weightedEntity(r).no : '本班无';
  const drift = S.equip?.drift || 0;
  const cal = (0.30 + drift).toFixed(2);
  DATA.brief = {
    rule: d.rule, directive: d.text, wanted,
    device: '全身扫描仪校准完成，漂移范围见简报校准说明',
    calibration: `门禁技术保障科 出具 · 漂移范围 ±${cal} · 值班号 ${num(r, 100, 999)}`,
    weather: S.weather,
    fragment: pick(r, POOL.fragments),
    edition: r() < .25 ? '新版《异常实体分类与查验规程》已送达' : '现行版《异常实体分类与查验规程》',
    sign: `${signer.job} ${signer.name}`,
    signer: signer.name,
  };

  const count = extreme ? (r() < .45 ? 1 : 0) : num(r, 8, 15);
  const residents = Object.assign({}, S.roster || {});
  const queue = [], scan = {}, reports = {}, asks = {}, slips = {};
  const used = new Set();
  const bias = k => DATA.brief.rule === k ? TUNE.bias : 0;
  prunePending();
  /* 到货延迟不积压：非极端天气日把挂着的延迟标记清掉 */
  if (!extreme) S.orders.forEach(o => { if (o.st === '待送达') o.delay = false; });

  const mkResident = (entity) => {
    let id;
    do { id = `${pick(r, POOL.zones)}-${String(num(r, 1000, 9999))}`; } while (used.has(id) || residents[id]);
    used.add(id);
    const zone = id.split('-')[0];
    const name = entity?.no === 'A1' && r() < .55 ? '江予' : pick(r, POOL.family) + pick(r, POOL.given);
    const issue = pick(r, POOL.issues), reason = pick(r, POOL.reasons), ret = pick(r, POOL.returns);
    const obj = {
      name, zone, id,
      stamp: pick(r, POOL.stamps), photo: '底档-' + id.slice(-4), issued: issue,
      sign: pick(r, POOL.signs),
      signMatch: r() < TUNE.issueBase + bias('sign') ? '与样本不符' : '与样本一致',
      change: r() < TUNE.issueBase + bias('register') ? pick(r, POOL.changes.slice(1)) : '无变更',
      valid: r() < TUNE.issueBase + .06 + bias('valid') ? '过期' : '有效',
      billNo: '出-' + id.slice(-4) + '-' + pick(r, ['甲','乙','丙']),
      seam: r() < TUNE.issueBase + bias('seam') ? '不齐' : '齐',
      stubShiftOk: r() > TUNE.issueBase + bias('stubShift'),
      reason, ret,
    };
    obj.inRegister = !['搬出','移送收容'].includes(obj.change);
    obj.libStale = r() < TUNE.conflictChance;
    // 内线电话：打去住户家里，有人接才给得出话；话与眼前人自述对不上时是线索，不是判定
    obj.home = { occupied: r() < .62, odd: !!entity || r() < .14 };
    residents[id] = obj;
    if (entity) residents[id].entity = entity.no;
    return { id, name, zone };
  };

  const tension = Math.min(TUNE.tensionCap, TUNE.tensionBase + n * TUNE.tensionStep);
  const pending = [];
  for (let i = 0; i < count; i++) {
    const canReturn = !extreme && (pending.length || (S.pendingIds || []).length);
    const backPressure = Math.min(.18, (S.pendingIds || []).length * .025);
    const kind = canReturn && r() < TUNE.returnChance + backPressure ? '回楼' : '出楼';
    let x, entity;
    if (kind === '回楼') {
      const ids = pending.map(p => p.id).concat(S.pendingIds || []);
      const rid = pick(r, ids);
      const rr = residents[rid];
      if (!rr) { x = mkResident(null); }
      else {
        x = { id: rid, name: rr.name, zone: rr.zone };
        // 伪人主要在回楼队列出现：出去时正常，回来时已经是另一种东西
        entity = rr.entity ? POOL.entities.find(e => e.no === rr.entity)
          : (r() < tension ? weightedEntity(r) : null);
        if (entity) { rr.entity = entity.no; if (rr.home) rr.home.odd = true; }
      }
    } else {
      // 出楼基本不会有伪人；极端天气日例外，来的必为伪人
      entity = extreme ? weightedEntity(r)
        : (r() < tension * TUNE.outEntityRate ? weightedEntity(r) : null);
      x = mkResident(entity);
    }
    const q = { kind, id: x.id, name: x.name, entity: entity ? entity.no : null,
                correct: entity ? entity.correct : null };
    queue.push(q);
    if (kind === '出楼') pending.push(q);

    let rows = scanRows(r, entity, drift, DATA.brief.rule === 'over' && kind === '出楼' ? TUNE.overExtra : 0);
    const base = residents[x.id]?.baseRows;
    if (kind === '回楼' && base) {
      const push = r() < (DATA.brief.rule === 'diff' ? TUNE.diffPushDirective : TUNE.diffPush) + (entity ? .3 : 0);
      if (push) rows = rows.map((row, i) => {
        if (i === 0 || i === 5 || r() < .6) return row;
        const v = (parseFloat(row[1]) + .45 + r() * .5).toFixed(2) + (row[0] === '声纹基频' ? 'Hz' : '');
        return [row[0], v, row[2], true];
      });
    }
    if (!scan[x.id]) scan[x.id] = {};
    scan[x.id][kind] = rows;
    if (kind === '出楼') scan[x.id].out = rows;
    const over = rows.filter(y => y[3]).length;
    const bl = base || (S.baselines[x.id] || {}).rows;
    const diff = kind === '回楼' ? diffOf(rows, bl) : null;
    reports[`${x.id}|${kind}`] = {
      advice: over >= 3 ? '建议上报收容局' : over >= 1 ? '建议复核扣留' : '建议放行',
      diff: diff ? [diff[0], diff[1], diff[2]] : null,
    };
    const set = pick(r, POOL.askSets);
    const fill = t => t.replace('{z}', x.zone).replace('{reason}', residents[x.id].reason).replace('{ret}', residents[x.id].ret);
    asks[x.id] = { '出楼': set.map(fill), '回楼': set.map(fill) };
    slips[x.id] = entity || (q.correct === null && r() < .18) ? pick(r, POOL.slip) : pick(r, POOL.slip.slice(0, 2));
  }
  DATA.queue = queue; DATA.residents = residents; DATA.scan = scan;
  DATA.reports = reports; DATA.asks = asks; DATA.slips = slips;
  S.event = null; S.eventSeen = false;
}

/* 按现行当日指令与编号册子，算出这位该落哪一枚章 */
function expectedOf(q) {
  const r = DATA.residents[q.id];
  if (!r) return '放行章';
  if (q.entity) {
    const e = POOL.entities.find(x => x.no === q.entity);
    return e ? e.correct : '复核扣留章';
  }
  const rows = DATA.scan[q.id]?.[q.kind] || [];
  const over = rows.filter(x => x[3]).length;
  const diff = DATA.reports[`${q.id}|${q.kind}`]?.diff;
  let stop = false;
  switch (DATA.brief.rule) {
    case 'valid':     stop = r.valid === '过期'; break;
    case 'seam':      stop = r.seam === '不齐'; break;
    case 'sign':      stop = r.signMatch !== '与样本一致'; break;
    case 'over':      stop = over >= 2; break;
    case 'diff':      stop = q.kind === '回楼' && !!diff && diff[2] === '是'; break;
    case 'register':  stop = !r.inRegister; break;
    case 'stubShift': stop = q.kind === '回楼' && !r.stubShiftOk; break;
  }
  if (DATA.brief.rule === 'diff' && stop) return '上报收容局章';
  return stop ? '复核扣留章' : '放行章';
}

/* ---------- 永久层 ---------- */
function blankMeta() {
  return { codex: {}, bonds: {}, achievements: [], seedRecords: [], edicts: [] };
}
function bond(name) {
  if (!S.meta.bonds[name]) S.meta.bonds[name] = { unlocked: false, stage: '未识', marks: [], logs: [] };
  return S.meta.bonds[name];
}
function markCodex(no, key) {
  if (!no) return;
  const e = S.meta.codex[no] || (S.meta.codex[no] = { 遇见:0, 正确处置:0, 上报收容:0, 放过:0 });
  e[key]++;
}
function unlock(name, how) {
  const b = bond(name);
  if (!b.unlocked) { b.unlocked = true; b.stage = '公务'; b.logs.unshift(how); if (b.logs.length > 8) b.logs.pop(); }
  S.unlocked[name] = true;
  if (!S.stages[name] || S.stages[name] === '未识') S.stages[name] = b.stage;
}
function setStage(name, stage) {
  const b = bond(name); b.unlocked = true; b.stage = stage;
  S.unlocked[name] = true; S.stages[name] = stage;
}
function syncBonds() {
  DATA.persons.forEach(p => {
    const b = S.meta.bonds[p.name];
    if (b) { S.unlocked[p.name] = b.unlocked; S.stages[p.name] = b.stage; }
  });
}

/* ---------- 状态 ---------- */
function fresh() {
  return {
    tab: 'check', sub: '', ov: '', confirm: '',
    seed: String(num(Math.random, 100000, 999999)),
    cycle: 1, shift: 1, period: '白班', post: '门岗', base: '第叁居民基地',
    qi: -1, phase: '',
    credits: 800, stamina: 80, sanity: 90, repute: 0, suspicion: 0, favor: 0, stance: 0,
    weekViolations: 0, lastPayWeek: 0, gifts: {}, giftLast: 0,
    flips: 3, weather: '常态，室外无预警', indoor: '室内恒温', extreme: false,
    briefRead: false, briefSign: false,
    collected: false, stampChecked: false, asked: [], catalogued: false,
    paper: { id: '', sign: false, marked: false, doubt: false, fold: 0, back: false },
    term: { screen: 1, bill: false, stub: false, archived: false, diff: false, unreturned: false, refreshed: false },
    report: { compared: false, doubt: false, read: false, review: '' },
    cover: false, sealed: false, radio: false, silent: false, waited: false, sealSec: 0,
    phoneLeft: TUNE.phonePerShift, phoneCard: null, phoneLog: '',
    stamped: null, gateOpen: false, writeoff: false, violations: 0,
    orders: [], delivered: false, parcel: null,
    unlocked: {}, stages: {}, reception: false, visitor: null, deputy: false, storySeen: false, withHim: false,
    unreturnedList: [], pendingIds: [], roster: {}, equip: {},
    event: null, eventSeen: false, eventSerial: 0,
    romanceSeen: [], romanceCard: null, romanceName: '', romanceSerial: 0,
    romanceQueue: '', romanceState: [], romanceShiftCount: 0, lastRomanceName: '', inkFresh: false,
    stampStub: '', settled: false,
    baselines: {}, stubArchive: [], traces: [], meta: blankMeta(),
    log: [], textSpeed: '标准', audio: '开', shopCat: '装备', archiveTab: '图鉴',
  };
}
const SAVE_KEY = 'd3gate.save.v1';
const SLOT_KEY = 'd3gate.slot.v1';
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return null; } }
function slotLoad() { try { return JSON.parse(localStorage.getItem(SLOT_KEY)); } catch (e) { return null; } }
/* 老存档里若响应已完成却还挂着封锁，视为响应到达，直接解开，避免卡死在队列暂停 */
function healState(s) {
  if (!s) return s;
  if (s.sealed && s.waited) {
    s.sealed = false; s.sealSec = 0; s.gateOpen = false;
    if (Array.isArray(s.log)) {
      s.log.unshift('收容局响应到达，封锁已解除，队列恢复。');
      if (s.log.length > 8) s.log.pop();
    }
  }
  if (s.sealed && !s.cover) s.cover = true;
  if (typeof s.phoneLeft !== 'number' || s.phoneLeft < 0) s.phoneLeft = TUNE.phonePerShift;
  return s;
}

/* 封面页：不写进 S，免得刷新时把进度覆盖掉 */
let TITLE = true, TITLE_NOTE = '';
function titleHTML() {
  const hasSave = !!load(), hasSlot = !!slotLoad();
  return `<div class="title-inner">
    <div class="title-mark">第 叁 闸 门</div>
    <div class="title-sub">太阳风暴之后 · 第叁居民基地门禁署 · 门岗查验员</div>
    <div class="title-gate"><i></i><i></i><span></span></div>
    <div class="title-keys">
      ${btn('开始游戏', 'titleNew', '', 'class="primary"')}
      ${btn('继续游戏', 'titleContinue', '', hasSave ? '' : 'disabled')}
      ${btn('存档', 'titleSave')}
      ${btn('读档', 'titleLoad', '', hasSlot ? '' : 'disabled')}
    </div>
    <div class="title-note">${esc(TITLE_NOTE || '进度存在本机浏览器 · 换设备请用档案里的存档码')}</div>
  </div>`;
}
function enterGame(x, msg) {
  S = healState(Object.assign(fresh(), x || {}, { meta: Object.assign(blankMeta(), (x || {}).meta || {}) }));
  syncBonds(); applyShift(); TITLE = false;
  if (!S.ov) S.ov = 'brief';
  if (msg) note(msg);
  render();
}
let S = (() => {
  const x = load();
  if (!x) return fresh();
  return healState(Object.assign(fresh(), x, { meta: Object.assign(blankMeta(), x.meta || {}) }));
})();

const cur = () => DATA.queue[S.qi] || null;
const c = () => (cur() ? DATA.residents[cur().id] : null);
const repKey = () => (cur() ? cur().id + '|' + cur().kind : '');
const note = t => { S.log.unshift(t); if (S.log.length > 8) S.log.pop(); };
const close = () => {
  S.ov = ''; S.confirm = '';
  if (S.romanceQueue) { S.ov = S.romanceQueue; S.romanceQueue = ''; }
  render();
};
const ov = (title, body, keys = '', cls = '') =>
  `<div class="sheet ${cls}"><h2>${title}</h2>${body}${keys ? `<div class="keys">${keys}</div>` : ''}</div>`;

/* ---------- 周目与结局 ---------- */
function endingCheck() {
  if (S.suspicion >= 8) return '被替换';
  if (S.violations >= 5) return '封门事故';
  if (S.stance <= -60) return '叛逃';
  if (S.repute >= 400) return '升迁';
  if (S.shift >= 6 && rng(shiftSeed() + '|end')() < .34) return '平稳退休';
  return null;
}
function applyInherit(choice) {
  const meta = S.meta, repute = S.repute, seed = S.seed;
  const edict = { cycle: S.cycle, ending: S.lastEnding, report: POOL.endings[S.lastEnding] || '', choice, repute, shift: S.shift };
  meta.edicts.unshift(edict); if (meta.edicts.length > 20) meta.edicts.pop();
  S = fresh();
  S.meta = meta; S.seed = seed; S.cycle = edict.cycle + 1;
  S.repute = 0;
  S.credits = 800 + Math.min(1600, Math.floor(repute * 6));
  S.post = repute >= 40 ? '督察' : repute >= 20 ? '组长' : repute >= 8 ? '正式' : '门岗';
  if (choice === '换基地') S.base = pick(rng(seed + S.cycle), ['第叁居民基地','第伍居民基地','第玖居民基地']);
  if (choice === '换岗位') S.post = pick(rng(seed + S.cycle + 'p'), ['门岗','复核','督察','内闸']);
  if (choice === '换时段') S.period = '凌晨班';
  if (choice === '时间跳跃') S.shift = 6;
  syncBonds();
  applyShift();
  S.ov = 'brief';
  note(`调令生效。第 ${S.cycle} 周目，${S.base} · ${S.post} · ${S.period}。`);
}

/* ---------- 顶部状态条 ---------- */
function statusHTML() {
  const q = DATA.queue.length, done = Math.max(0, S.qi + (S.gateOpen || (S.stamped && S.stamped !== '放行章') ? 1 : 0));
  const items = [
    ['周目', S.cycle], ['班次', S.shift], ['时段', S.period], ['委派', `${S.base} · ${S.post}`],
    ['队列', `${Math.min(done, q)}/${q}`],
    ['信用点', S.credits], ['体力', S.stamina], ['理智', S.sanity],
    ['声望', S.repute], ['怀疑值', S.suspicion], ['人情', S.favor], ['立场值', S.stance],
    ['翻档剩余次数', S.flips], ['室外天气', S.weather], ['室内恒温', '是'],
  ];
  return `<div class="row">${items.map(([k, v]) => `<span>${k} <b>${esc(v)}</b></span>`).join('')}</div>
    <div class="sub">${S.sealed ? '<span class="status-alarm">紧急封闭 · 响应中</span>' : ''}
      ${btn('简报', 'top', 'brief')}${btn('应急', 'top', 'emergency')}${btn('档案', 'top', 'archive')}</div>`;
}

/* ---------- 玻璃大屏 ---------- */
function silhouette(id) {
  const n = id ? id.charCodeAt(id.length - 1) % 7 : 0;
  const sw = 28 + n, hy = 44 + n % 3;
  return `<svg viewBox="0 0 120 200" preserveAspectRatio="xMidYMax meet" width="78" height="128">
    <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2d414a"/><stop offset="1" stop-color="#0b1317"/></linearGradient></defs>
    <circle cx="60" cy="${hy}" r="17" fill="url(#fg)" stroke="#62838f" stroke-width="1" opacity=".92"/>
    <path d="M${60-sw} 200 L${60-sw} ${hy+50} Q60 ${hy+16} ${60+sw} ${hy+50} L${60+sw} 200 Z"
      fill="url(#fg)" stroke="#62838f" stroke-width="1" opacity=".92"/>
    <path d="M60 ${hy+18} L60 200" stroke="#3f5863" stroke-width="1" opacity=".55"/>
  </svg>`;
}
function glassHTML() {
  const q = cur();
  const fig = q ? `<div class="figure">${silhouette(q.id)}</div><div class="shadow"></div>` : '';
  const floats = (S.delivered && S.orders.some(o => o.st === '已到门口') ? '<div class="g-float delivery">门口到货</div>' : '')
    + (S.reception ? '<div class="g-float">有人找你</div>' : '')
    + (S.event && !S.eventSeen ? '<div class="g-float notice">管理局通报</div>' : '');
  const hudL = [
    q ? `队列 <b>${q.kind} · ${q.name} · ${q.id}</b>` : '队列 <b>未叫号</b>',
    `当日要点 <b>${esc(DATA.brief.directive)}</b>`,
    S.deputy ? '<b>本班由门禁署代班员接替，门岗查验员即刻离岗。</b>' : '',
    S.romanceState.length ? `<b>${esc(S.romanceState[S.romanceState.length-1])}</b>` : '',
  ].filter(Boolean).join('<br>');
  const hudR = [
    `闸门 <b>${S.sealed ? '紧急封闭' : (S.gateOpen ? '已开' : '闭合')}</b>`,
    S.sealed ? '<b class="alarm">响应倒计时 90 秒 · 队列暂停</b>' : '',
    `读数概览 <b>${q ? (DATA.reports[repKey()]?.advice || '建议放行') : '待叫号'}</b>`,
    `窗外 <b>${esc(S.weather)}</b>`,
    `<b>${esc(S.indoor)}</b>`,
  ].filter(Boolean).join('<br>');
  const seal = S.sealed ? `<div class="seal-bar">紧 急 封 闭 · 收 容 局 响 应 中 · 队 列 暂 停</div><div class="seal-veil"></div>` : '';
  return `<div class="scene"><div class="lamp"></div></div>
    <div class="gate"><i></i><i></i><span class="led"></span></div>
    <div class="frame"></div><div class="mullion"></div>
    ${fig}
    ${S.extreme ? '<div class="weather-veil"></div>' : ''}
    ${seal}
    <div class="reflect"></div><div class="scanlines"></div>
    <div class="hud t">玻 璃 大 屏 · 第叁闸门</div>
    <div class="hud l">${hudL}</div>
    <div class="hud r">${hudR}</div>
    ${floats}`;
}

/* ---------- 各 tab ---------- */
/* 桌面单据台：把已递交的文件一次摊开，两两对不上的字段就地标红。
   只显示"对不上"，不给处置结论；判定仍在印章位落章。 */
function inkStamp(kind, shiftText, faded, fresh) {
  const label = kind === '放行章' ? '放 行' : kind === '复核扣留章' ? '复 核 扣 留' : '上 报 收 容';
  return `<svg class="ink${faded ? ' faded' : ''}${fresh ? ' just' : ''}" viewBox="0 0 120 120" aria-label="${esc(kind)}">
    <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="4"/>
    <circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <text x="60" y="55" text-anchor="middle" font-size="21" font-weight="700" fill="currentColor" letter-spacing="2">${label}</text>
    <text x="60" y="76" text-anchor="middle" font-size="9" fill="currentColor" letter-spacing="1">第叁闸门 · 门禁署</text>
    <text x="60" y="94" text-anchor="middle" font-size="9" fill="currentColor">${esc(shiftText || '')}</text>
    <path d="M60 8v6M60 106v6M8 60h6M106 60h6" stroke="currentColor" stroke-width="2"/>
  </svg>`;
}
function deskFlags(q) {
  const c = q ? DATA.residents[q.id] : null;
  if (!c) return {};
  return {
    valid: c.valid !== '有效',
    seam: c.seam !== '齐',
    sign: c.signMatch !== '与样本一致',
    register: !c.inRegister,
    stubShift: q.kind === '回楼' && !c.stubShiftOk,
  };
}
function deskField(k, v, bad, hint) {
  return `<div class="dfield${bad ? ' diff' : ''}"><span>${esc(k)}</span><span>${esc(v)}${bad && hint ? `<i>${esc(hint)}</i>` : ''}</span></div>`;
}
function deskPaper(title, sub, rows, extra, stampHTML) {
  return `<div class="sheet-paper"><div class="p-head"><b>${esc(title)}</b><small>${esc(sub)}</small></div>
    <div class="p-body">${rows.join('')}</div>${stampHTML || ''}${extra || ''}</div>`;
}
function deskHTML() {
  const q = cur();
  if (!q) return '<div class="desk-empty">桌面待收件。点「下一位」叫号后，文书会摊在这里。</div>';
  const c = DATA.residents[q.id] || {};
  const f = deskFlags(q);
  const back = S.phase === '回楼';
  const rows = (DATA.scan[q.id]?.[S.phase] || DATA.scan[q.id]?.out || []);
  const rp = DATA.reports[repKey()] || {};
  const over = rows.filter(x => x[3]).length;
  const billOn = S.term.bill, paperOn = S.paper.id === q.id;

  const idCard = deskPaper('身 份 证 件', `证件号 ${q.id}`, [
    deskField('姓名', c.name || q.name, false),
    deskField('住址区', c.zone || '—', false),
    deskField('签发日期', c.issued || '—', false),
    deskField('有效期', c.valid || '—', f.valid, '与底档不符'),
    deskField('签发章样式', c.stamp || '—', false),
    deskField('小照片底档', c.photo || '—', false),
  ], `<div class="p-foot">门禁署核发 · 出楼、回楼均须出示</div>`);

  const residentCard = back
    ? deskPaper('回 楼 核 验 单', '盖章件 · 居民回楼时出示', [
        deskField('证件号', q.id, false),
        deskField('签收字迹', c.sign || '—', false),
        deskField('盖章班次', c.stubShiftOk ? '与本班一致' : '对不上', f.stubShift, '与存根不符'),
        deskField('原放行班次', S.roster[q.id]?.stampShift ? `第 ${S.roster[q.id].stampShift} 班` : '—', false),
      ], `<div class="p-foot">须与身份证件一并出示 · 再过一次全身扫描</div>`,
      `<div class="stamp-slot old"><span class="slot-label">原 盖 章 处</span>
         ${S.roster[q.id]?.stampName
            ? inkStamp(S.roster[q.id].stampName, `第 ${S.roster[q.id].stampShift || '?'} 班`, !!f.stubShift)
            : '<span class="no-ink">无盖章件</span>'}
       </div>`)
    : deskPaper('出 楼 申 请 单 · 居 民 联', '居民出楼时递交', [
        deskField('两联编号', c.billNo || '—', false),
        deskField('签发章', c.stamp || '—', false),
        deskField('骑缝', c.seam || '—', f.seam, '与安保联不符'),
        deskField('签发日期', c.issued || '—', false),
        deskField('签名字样', c.signMatch || '—', f.sign, '与纸档签名样本不符'),
        deskField('外出事由', c.reason || '—', false),
        deskField('返回时段', c.ret || '—', false),
      ], `<div class="p-foot">与安保联逐项对齐后方可盖章</div>`);

  /* 章盖在纸上：出楼盖回楼核验单交居民带走，回楼盖本班处置存根 */
  const stampCard = deskPaper(back ? '本 班 处 置 存 根' : '回 楼 核 验 单',
    back ? '当班留存 · 不交居民' : '待盖章 · 放行时交居民带走', [
      deskField('班次 / 位次', `第 ${S.shift} 班 · 第 ${S.qi+1} 位`, false),
      deskField('证件号', q.id, false),
      deskField('队列类型', S.phase, false),
      deskField('盖章状态', S.stamped ? '已盖章 · 不可逆' : '待盖章', false),
    ], `<div class="p-foot">${back ? '与回楼核验单盖章件一并归档' : '居民回楼时须出示此盖章件'}</div>`,
    `<div class="stamp-slot${S.stamped ? ' sealed' : ''}"><span class="slot-label">盖 章 处</span>
       ${S.stamped ? inkStamp(S.stamped, `第 ${S.shift} 班`, false, !!S.inkFresh) : '<span class="no-ink">待落章</span>'}
     </div>`);

  const billCard = billOn ? deskPaper('出 楼 申 请 单 · 安 保 联', '事先留存于安保', [
      deskField('两联编号', c.billNo || '—', false),
      deskField('签发章', c.stamp || '—', false),
      deskField('骑缝', '齐', false),
      deskField('签发日期', c.issued || '—', false),
      deskField('留存字样', c.sign || '—', false),
      deskField('在册', c.inRegister ? '是' : '否', f.register, '变更记录为准'),
    ], `<div class="p-foot">官方留存联 · 与居民联比对</div>`)
    : `<div class="sheet-paper ghost"><div class="p-head"><b>出 楼 申 请 单 · 安 保 联</b><small>尚未调取</small></div>
        <div class="p-body ghost-body">${btn('调安保联','deskBill','','class="primary"')}</div></div>`;

  const paperCard = paperOn ? deskPaper('纸 质 档 案 · 底 档', '原始申请表副本 / 签名样本', [
      deskField('签名字样', c.sign || '—', false),
      deskField('签名字迹基准', '与样本一致', false),
      deskField('有效期基准', '有效', false),
      deskField('骑缝基准', '齐', false),
      deskField('变更记录', c.change || '无变更', false),
      deskField('在册', c.inRegister ? '是' : '否', f.register, '变更记录为准'),
    ], `<div class="p-foot">翻档剩余 ${S.flips} 次</div>`)
    : `<div class="sheet-paper ghost"><div class="p-head"><b>纸 质 档 案 · 底 档</b><small>未抽出</small></div>
        <div class="p-body ghost-body">${btn('翻底档','deskPaper','',S.flips<=0?'disabled':'class="primary"')}</div></div>`;

  const machineCard = `<div class="sheet-paper machine"><div class="p-head"><b>机 器 报 告 单</b><small>报-${S.qi+1} · 建议，非处置</small></div>
    <div class="p-body">${rows.map(([k,v,base,o]) =>
      `<div class="rline${o ? ' over' : ''}"><span>${esc(k)}</span><span>${esc(v)}</span><span>${o ? '越界' : '范围内'}</span></div>`).join('')}
      <div class="radvice">机器结论：${esc(rp.advice || '建议放行')}（建议，非处置）</div>
      ${rp.diff ? `<div class="radvice">出入差值：${rp.diff.join(' / ')}</div>` : ''}
    </div>
    <div class="p-foot">越界 ${over} 行 · ${btn('调阅本次报告单','report')}</div></div>`;

  const labels = { valid:'有效期', seam:'骑缝', sign:'签名字样', register:'在册', stubShift:'盖章班次' };
  const diffs = Object.keys(f).filter(k => f[k]).map(k => labels[k]);
  return `<div class="desk-bar"><span>桌 面 单 据 台</span><span class="desk-hint">红边即对不上，只标差异，不给结论</span></div>
    <div class="desk-index ${diffs.length ? 'has' : ''}">${diffs.length
      ? `对不上 ${diffs.length} 处：${esc(diffs.join(' · '))}` : '本件各栏对齐'}</div>
    <div class="desk-grid">${idCard}${stampCard}${residentCard}${machineCard}${billCard}${paperCard}</div>`;
}

function phoneHTML() {
  const q = cur();
  return `<div class="panel phone"><h3>内 线 电 话</h3>
    <div class="field"><span>本班剩余</span><span>${S.phoneLeft} 次</span></div>
    <div class="desc">办公桌角一台内线电话，可拨到住户家里。有人接才问得出话，话只作线索，不作判定。</div>
    <div class="keys" style="margin-top:8px">${btn('拨号','phone','',(!q || S.phoneLeft<=0)?'disabled':'class="primary"')}</div>
    ${S.phoneLog ? `<div class="rec hi">${esc(S.phoneLog)}</div>` : ''}
  </div>`;
}

function checkHTML() {
  const q = cur();
  const canNext = !S.sealed && S.qi < DATA.queue.length - 1 && (S.qi === -1 || S.gateOpen || (S.stamped && S.stamped !== '放行章') || S.writeoff);
  const canStamp = S.collected && !S.stamped && !S.deputy;
  const sbtn = (label, act, v, on, dis) => btn(label, act, v, `${on ? 'class="on"' : ''} ${dis ? 'disabled' : ''}`);
  const stamps = ['放行章', '复核扣留章', '上报收容局章'].map(x =>
    sbtn(x, 'stamp', x, S.stamped === x, !canStamp)).join('');
  return `${deskHTML()}${phoneHTML()}
  <div class="panel"><h3>递 交 位</h3>
    <div class="field"><span>当前队列</span><span>${q ? `${q.kind} · ${q.name} · ${q.id}` : '未叫号'}</span></div>
    <div class="field"><span>已收文书</span><span>${S.collected ? (S.phase === '出楼' ? '身份证件 / 出楼申请单·居民联' : '身份证件 / 回楼核验单（盖章件）') : '—'}</span></div>
    <div class="keys" style="margin-top:8px">
      ${btn('下一位', 'next', '', canNext ? 'class="primary"' : 'disabled')}
      ${btn('收件', 'collect', '', S.collected ? 'class="on"' : !q ? 'disabled' : '')}
      ${btn('核章', 'checkStamp', '', S.stampChecked ? 'class="on"' : (S.phase !== '回楼' || !S.collected ? 'disabled' : ''))}
      ${btn('取件', 'pickup', '', S.orders.some(o => o.st === '已到门口') ? 'class="primary"' : 'disabled')}
      ${btn('接待', 'reception', '', S.reception ? 'class="primary"' : 'disabled')}
      ${btn('通报', 'eventOpen', '', S.event && !S.eventSeen ? 'class="primary"' : 'disabled')}
    </div>
  </div>
  <div class="panel"><h3>问 话 区</h3>
    <div class="keys">${[1,2,3].map(i => sbtn(`问话 ${i}`, 'ask', i, S.asked.includes(i), !q || !S.collected)).join('')}</div>
    ${S.asked.length && q ? `<div class="rec hi">${S.asked.map(i => esc((DATA.asks[q.id]?.[S.phase] || [])[i-1] || '')).join('　')}</div>` : ''}
    ${S.asked.includes(3) && DATA.slips[q?.id] ? `<div class="rec">${esc(DATA.slips[q.id])}</div>` : ''}
  </div>
  <div class="panel"><h3>印 章 位</h3>
    <div class="keys">${stamps}</div>
    <div class="stamp ${S.stamped ? 'done' : ''}" style="margin-top:8px">${S.stamped ? `已落：${S.stamped}（不可逆）` : '未落章'}</div>
    <div class="keys" style="margin-top:8px">
      ${btn('开外闸', 'gate', '开外闸', (S.stamped === '放行章' && S.phase === '出楼' && !S.gateOpen) ? 'class="primary"' : 'disabled')}
      ${btn('开内闸', 'gate', '开内闸', (S.stamped === '放行章' && S.phase === '回楼' && S.stampChecked && !S.gateOpen) ? 'class="primary"' : 'disabled')}
      ${btn('挂账核销', 'writeoff', '', (S.phase === '回楼' && S.gateOpen && !S.writeoff) ? 'class="primary"' : 'disabled')}
    </div>
    <div class="keys" style="margin-top:8px">
      ${btn('翻分类册', 'catalog')}
      ${btn('结束本班', 'endShift', '', S.deputy ? 'disabled' : 'class="warn"')}
      ${btn('跟他走', 'withHim', '', S.deputy ? 'class="primary"' : 'disabled')}
      ${btn('回休息室', 'sub', 'rest')}
    </div>
  </div>
  <div class="panel"><h3>查 验 记 录</h3>
    ${S.log.length ? S.log.map(x => `<div class="rec">${esc(x)}</div>`).join('') : '<div class="desc">尚无记录。</div>'}
    ${S.report.review ? `<div class="rec hi">人工复核栏：${esc(S.report.review)}</div>` : ''}
  </div>`;
}

function paperHTML() {
  const p = S.paper, q = cur();
  const r = p.id ? DATA.residents[p.id] : null;
  const out = !!r && !p.back;
  const dis = out ? '' : 'disabled';
  const folds = [
    { name:'原始申请表副本', rows: r ? [
      ['证件号', r.id], ['姓名', r.name], ['住址区', r.zone],
      ['签发日期', r.issued], ['签发章样式', r.stamp], ['小照片底档', r.photo],
      ['身份证件有效期', r.valid], ['两联编号', r.billNo], ['骑缝', r.seam],
    ] : [] },
    { name:'签名样本', rows: r ? [
      ['签名字样基准', r.sign], ['居民联签名字样', r.signMatch],
      ['比对结果', p.sign ? (r.signMatch === '与样本一致' ? '与样本一致' : '与样本不符') : '未比对'],
    ] : [] },
    { name:'最新《居民变更记录》', rows: r ? [
      ['变更记录', r.change], ['在册', r.inRegister ? '是' : '否'],
      ['盖章班次', r.stubShiftOk ? '与本班一致' : '对不上'],
      ['库状态', r.libStale ? '纸档已更新，终端可能滞后' : '与终端同步'],
    ] : [] },
  ];
  const fold = folds[p.fold] || folds[0];
  const canLookup = q && S.flips > 0 && (!out || p.id !== q.id);
  return `
  <div class="panel"><h3>纸 质 档 案 区 · 翻档剩余 ${S.flips}</h3>
    <div class="screens">${folds.map((x,i)=>btn(x.name,'paperFlip',i,
      p.fold===i ? 'class="on"' : (out ? '' : 'class="muted"'))).join('')}</div>
    <div class="keys">
      ${btn('按证件号检索','paperLookup','', canLookup ? 'class="primary"' : 'disabled')}
      ${btn('比对签名','paperSign','', [p.sign?'class="on"':'',dis].filter(Boolean).join(' '))}
      ${btn('标记在册·不在册','paperMark','', [p.marked?'class="on"':'',dis].filter(Boolean).join(' '))}
      ${btn('标记疑点','paperDoubt','', [p.doubt?'class="on"':'',dis].filter(Boolean).join(' '))}
      ${btn('放回','paperBack','', out ? '' : 'disabled')}
    </div>
    ${S.flips <= 0 ? '<div class="rec bad">翻档次数已用尽；文书用品里的存根簿、骑缝尺可以补。</div>' : ''}
    ${out ? `<div class="paper-sheet"><div class="p-head"><b>${esc(fold.name)}</b><small>${esc(p.id)}</small></div>
      ${fold.rows.map(([k,v])=>`<div class="field"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}
      <div class="hint">三叠已抽出，点上方名称换一叠看。</div></div>`
      : `<div class="desc" style="margin-top:8px">${p.back ? '三叠已放回，可重新检索。' : '三叠未抽出。先点「按证件号检索」。'}</div>`}
    ${p.sign && out ? `<div class="rec ${r.signMatch === '与样本一致' ? 'hi':'bad'}">居民联签名字样${esc(r.signMatch)}，已与签名样本比对。</div>` : ''}
    ${p.marked && out ? `<div class="rec ${r.inRegister ? 'hi':'bad'}">《居民变更记录》为准，${r.inRegister ? '在册':'不在册'}。</div>` : ''}
    ${p.doubt && out ? '<div class="rec bad">疑点便签已挂到本次查验记录。</div>' : ''}
  </div>`;
}

function terminalHTML() {
  const t = S.term, q = cur();
  const screens = [1,2,3].map(i => btn('屏' + '一二三'[i-1], 'screen', i, t.screen === i ? 'class="on"':'')).join('');
  const rp = q ? DATA.reports[repKey()] : null;
  let body = '';
  if (t.screen === 1) body = [
    ['安保联是否登记', t.bill ? '已登记' : '未调取'],
    ['居民联编号', q ? DATA.residents[q.id].billNo : '—'],
    ['两联签发章 / 骑缝 / 签发日期', t.bill ? (() => {
      const c = q ? DATA.residents[q.id] : null;
      if (!c) return '—';
      if (c.libStale && !t.refreshed) return '样式 乙 · 骑缝 齐 · 十二年三月（库状态未同步）';
      return `样式 ${c.stamp} · 骑缝 ${c.seam} · ${c.issued}`;
    })() : '—'],
    ['回楼核验单盖章', S.stamped === '放行章' && S.phase === '出楼' ? '已盖章' : '—'],
    ['盖章班次', S.stampStub || '—'],
    ['归档报告单', t.archived ? `已并入存根（${S.stubArchive.length} 份）` : '—'],
  ].map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
  if (t.screen === 2) body = [
    ['出楼时间戳', S.stampStub || '—'],
    ['两次全身扫描读数', S.baselines[q?.id] ? '已取基线' : '—'],
    ['出入差值', rp?.diff ? rp.diff.join(' / ') : '—'],
    ['未回楼名单', S.unreturnedList.length ? S.unreturnedList.join('、') : '空'],
    ['逾期挂账', S.unreturnedList.length ? `${S.unreturnedList.length} 条` : '无'],
  ].map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('') + (t.refreshed ? '<div class="rec">库状态已刷新，同步滞后留痕。</div>' : '');
  if (t.screen === 3) body = [
    ['管理局标注', DATA.brief.wanted === '本班无' ? '无' : '通缉 ' + DATA.brief.wanted],
    ['公众人物特殊通行备案', '无'], ['免检权限','无'],
    ['既往上报','无'], ['违规记录', S.violations],
    ['库同步状态', (q && DATA.residents[q.id]?.libStale && !S.term.refreshed) ? '未同步 · 以纸档为准' : '已同步'],
    ['简报署名', DATA.brief.sign],
  ].map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
  return `
  <div class="panel"><h3>三 联 屏 幕 终 端</h3>
    <div class="screens">${screens}</div>${body}
    <div class="keys" style="margin-top:8px">
      ${btn('调安保联','securityBill','',t.bill?'class="on"':'')}
      ${btn('登记盖章存根','stub','',t.stub?'class="on"':'')}
      ${btn('调阅本次报告单','report')}
      ${btn('对照','compare','',S.report.compared?'class="on"':'')}
      ${btn('归档报告单','archiveReport','',t.archived?'class="on"':'')}
      ${btn('查看出入差值','diff','',t.diff?'class="on"':'')}
      ${btn('未回楼名单·逾期查询','unreturned')}
      ${btn('刷新库状态','refresh','',t.refreshed?'class="on"':'')}
    </div>
    ${S.report.read ? '<div class="rec">机器报告单已阅。</div>' : ''}
  </div>`;
}

function offHTML() {
  if (S.sub === 'rest') return restHTML();
  if (S.sub === 'relation') return relationHTML();
  if (S.sub === 'shop') return shopHTML();
  return `
  <div class="panel"><h3>下 班</h3>
    ${[['信用点',S.credits],
       ['本周',`${(S.shift-1) % TUNE.shiftPerWeek + 1}/${TUNE.shiftPerWeek} 班`],
       ['岗位','门岗查验员 · 危险岗位'],
       ['周薪',`${TUNE.wage * TUNE.shiftPerWeek} · 每 ${TUNE.shiftPerWeek} 班一发`],
       ['体力',S.stamina],['理智',S.sanity],['声望',S.repute],['怀疑值',S.suspicion],['人情',S.favor],['立场值',S.stance],['违规记录',S.violations]]
      .map(([k,v])=>`<div class="field"><span>${k}</span><span>${v}</span></div>`).join('')}
    <div class="keys" style="margin-top:8px">
      ${btn('回休息室','sub','rest','class="primary"')}${btn('关系','sub','relation')}${btn('购物','sub','shop')}
      ${btn('休息','offAct','休息')}${btn('用餐','offAct','用餐')}${btn('洗浴','offAct','洗浴')}
      ${btn('查阅公开存档','publicArchive')}
      ${btn('进入下一班','nextShift','','class="primary"')}
    </div>
  </div>`;
}

function restHTML() {
  return `<div class="subpage rest"><div class="curtain"></div><div class="bar"><span>休 息 室</span>${btn('返回','sub','')}</div>
    <div class="desc">帘子后面。床、桌椅、柜子、小洗浴室、卫生间。${esc(S.indoor)}。</div>
    <div class="keys" style="margin-top:8px">${['床','桌椅','柜子','洗浴','卫生间'].map(x=>btn(x,'rest',x)).join('')}</div>
    <div id="restBody" style="margin-top:8px"></div>
    <div class="keys" style="margin-top:8px">${btn('进入下一班','nextShift','','class="primary"')}</div>
  </div>`;
}

function portrait(name, unlocked) {
  if (unlocked) return `<div class="portrait"><img src="portraits/${esc(name)}.jpg" alt="${esc(name)}"></div>`;
  return `<div class="portrait"><svg viewBox="0 0 200 280" preserveAspectRatio="xMidYMid meet">
    <rect x="4" y="4" width="192" height="272" fill="none" stroke="#3a454e" stroke-width="2"/>
    <circle cx="100" cy="86" r="26" fill="none" stroke="#4b5861" stroke-width="2"/>
    <path d="M60 250 L60 160 Q100 120 140 160 L140 250 M100 130 L100 250" fill="none" stroke="#4b5861" stroke-width="2"/>
  </svg></div>`;
}
function relationHTML() {
  const cards = DATA.persons.map(p => {
    const on = !!S.unlocked[p.name];
    if (!on) return `<div class="card locked"><div>${portrait(p.name, false)}</div></div>`;
    return `<div class="card">${portrait(p.name, true)}<div class="nm">${esc(p.name)}</div><div class="job">${esc(p.job)}</div>
      <div class="stage">${esc(S.stages[p.name] || '未识')}</div></div>`;
  }).join('');
  const chosen = S.relationPick;
  const b = chosen ? S.meta.bonds[chosen] : null;
  const detail = chosen && b ? `<div class="panel"><h3>${esc(chosen)}</h3>
    <div class="detail-portrait">${portrait(chosen, true)}</div>
    <div class="field"><span>档案登记职务</span><span>${esc(DATA.persons.find(p=>p.name===chosen).job)}</span></div>
    <div class="field"><span>阶段</span><span>${esc(b.stage)}</span></div>
    <div class="field"><span>关系记录</span><span>${esc(b.logs[0] || '—')}</span></div>
    <div class="field"><span>关键选择印记</span><span>${b.marks.length ? b.marks.join('、') : '—'}</span></div>
    <div class="keys" style="margin-top:8px">${btn('联系','contact','', (b.stage==='已应允')?'':'disabled')}${btn('剧情','plot')}</div>
  </div>` : '';
  return `<div class="subpage"><div class="bar"><span>关 系 · 八 格 卡 槽</span>${btn('返回','sub','')}</div>
    <div class="cards">${cards}</div>
    <div class="keys" style="margin-top:8px">${DATA.persons.map(p=>btn(p.name,'relationPick',p.name,(S.relationPick===p.name?'class="on"':'')+(S.unlocked[p.name]?'':' disabled'))).join('')}</div>
    ${detail}</div>`;
}

function shopHTML() {
  const cats = ['装备','消耗品','生活用品','文书用品'];
  const rows = DATA.goods.filter(g => g.cat === S.shopCat);
  const list = rows.map(g =>
    `<div class="goods" data-tier="${esc(g.tier)}">${goodsIcon(g)}<div class="info">${esc(g.name)}<small>${esc(g.tier)} · ${esc(g.info)} · ${g.price} 信用点</small></div>${btn('下单','order',g.name,S.credits < g.price ? 'disabled' : '')}</div>`).join('');
  const orders = S.orders.length ? S.orders.map(o=>`<div class="field"><span>${esc(o.name)}</span><span>${esc(o.st)}</span></div>`).join('') : '<div class="desc">无订单。</div>';
  return `<div class="subpage"><div class="bar"><span>购 物 · ${DATA.goods.length} 件在售</span>${btn('返回','sub','')}</div>
    <div class="screens">${cats.map(x=>btn(x,'shopCat',x,S.shopCat===x?'class="on"':'')).join('')}</div>
    <div class="field"><span>余额</span><span>${S.credits} 信用点</span></div>
    <div class="hint">本类 ${rows.length} 件 · 平价 / 常规 / 精良 / 珍藏</div>
    ${S.extreme ? '<div class="rec">配送延迟</div>' : ''}
    <div style="margin-top:8px">${list}</div>
    <h3 style="font-size:11px;color:var(--dim);font-weight:normal;letter-spacing:2px;border-bottom:1px solid var(--line);padding-bottom:6px">订 单</h3>
    ${orders}
    ${S.parcel ? `<div class="rec hi">柜子：${esc(S.parcel)}</div>` : ''}
  </div>`;
}

/* ---------- 弹层 ---------- */
function overlayHTML() {
  if (!S.ov) return '';
  const back = btn('返回', 'close');
  switch (S.ov) {
    case 'brief': {
      const b = DATA.brief;
      const rows = [['当日管理局指令',b.directive],['通缉编号',b.wanted],['设备状态',b.device],['校准说明',b.calibration],['天气',b.weather],['世界观碎片',b.fragment],['新版册子',b.edition],['署名',b.sign],['委派',`${S.base} · ${S.post} · ${S.period}`]]
        .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
      return ov('班 前 简 报', rows, `${btn('确认已阅','briefRead','','class="primary"')}${btn('回看本班简报','close')}`);
    }
    case 'report': case 'compare': {
      const q = cur(), rp = DATA.reports[repKey()] || { advice: '建议放行', diff: null };
      if (!q) return '';
      const rows = (DATA.scan[q.id]?.[q.kind] || DATA.scan[q.id]?.out || []).map(([k,v,base,over]) =>
        `<tr><td>${esc(k)}</td><td>${esc(v)}</td><td>${esc(base)}</td><td class="${over?'over':''}">${over?'越界':'范围内'}</td></tr>`).join('');
      const body = `
        <div class="field"><span>报告单号 / 班次 / 队列类型</span><span>报-${S.qi+1} / ${S.shift} / ${esc(q.kind)}</span></div>
        <div class="field"><span>时间戳 / 证件号</span><span>本班 · 第 ${S.qi+1} 位 / ${esc(q.id)}</span></div>
        <table><tr><th>全身扫描项</th><th>实测值</th><th>官方校准基线</th><th>漂移范围</th></tr>${rows}</table>
        ${rp.diff ? `<div class="field"><span>出入差值 / 官方阈值 / 是否异常</span><span>${rp.diff.join(' / ')}</span></div>` : ''}
        <div class="field"><span>设备状态</span><span>${esc(DATA.brief.calibration)}</span></div>
        ${q.entity ? `<div class="field"><span>规程编号 / 处置等级</span><span>${esc(q.entity)} · ${esc(POOL.entities.find(e=>e.no===q.entity)?.dispose || '')}</span></div>` : ''}
        <div class="field"><span>机器结论</span><span>${esc(rp.advice)}（建议，非处置）</span></div>
        <div class="hint">人工复核栏：${S.report.review ? esc(S.report.review) : '留白'}</div>
        <div class="keys" style="margin-top:6px">${['与纸档一致','与证件一致','存疑'].map(x=>btn(x,'review',x,S.report.review===x?'class="on"':'')).join('')}</div>
        ${S.ov==='compare' ? `<div class="panel" style="margin-top:8px"><h3>并 排 纸 档</h3>
          ${[['证件号',q.id],['姓名',c().name],['住址区',c().zone],['签发章样式',c().stamp],
             ['签名字样',c().sign],['居民联签名字样',c().signMatch],['两联编号',c().billNo],
             ['骑缝',c().seam],['变更记录',c().change],['在册',c().inRegister?'是':'否'],
             ['身份证件有效期',c().valid]]
            .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('')}</div>` : ''}`;
      return ov('机 器 报 告 单', body,
        `${btn('对照','compare')}${btn('标记疑点','reportDoubt','',S.report.doubt?'class="on"':'')}${btn('收起','close')}${btn('归档报告单','archiveReport')}${btn('确认已阅','reportRead','','class="primary"')}`);
    }
    case 'catalog': {
      const rows = DATA.catalog.map(x => `<tr><td>${x.no}</td><td>${esc(x.look)}</td><td>${esc(x.read)}</td><td>${esc(x.act)}</td><td>${esc(x.lv)}</td></tr>`).join('');
      return ov('《异常实体分类与查验规程》', `<table><tr><th>编号</th><th>外观特征</th><th>读数特征</th><th>行为破绽</th><th>处置等级</th></tr>${rows}</table>`, back);
    }
    case 'phone': {
      const q = cur(); if (!q) return '';
      const c = DATA.residents[q.id] || {}, card = S.phoneCard || {};
      const rows = [
        ['拨号 / 住址区', `${esc(c.zone || '—')} · ${esc(q.id)}`],
        ['住户家里', card.occupied ? '有人接' : '无人接听'],
        ['答话', card.reply || '—'],
      ].map(([k, val]) => `<div class="field"><span>${k}</span><span>${val}</span></div>`).join('');
      return ov('内 线 电 话', `${rows}<div class="hint">只给线索，不作判定；判定仍在查验台落章。</div>`,
        `${btn('记入查验记录','phoneNote','','class="primary"')}${btn('挂断','close')}`);
    }
    case 'confirmStamp': return ov('二 次 确 认', `<div class="desc">${esc(S.confirm)}　盖章不可逆。</div>`, `${btn('确认','stampDo',S.confirm,'class="warn"')}${back}`);
    case 'confirmCover': return ov('二 次 确 认', `<div class="desc">打开保护罩即留痕。</div>`, `${btn('确认','coverDo','','class="warn"')}${back}`);
    case 'confirmSeal': return ov('二 次 确 认', `<div class="desc">紧急封闭。</div>`, `${btn('确认','sealDo','','class="warn"')}${back}`);
    case 'emergency': {
      const rows = [['有机玻璃保护罩',S.cover?'已打开':'闭合'],
        ['紧急封闭',S.sealed?'已启动 · 内外闸落锁':'未启动'],
        ['响应倒计时',S.sealed?'90 秒 · 队列暂停':(S.waited?'已结束':'—')],
        ['切断广播',S.radio?'已切断':'—'],
        ['静默封门',S.silent?'已执行':'—'],
        ['等待收容局响应',S.sealed?'待完成 · 点下方按钮解除封锁':(S.waited?'已完成 · 封锁解除':'—')]]
        .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
      const tip = S.sealed
        ? '<div class="rec bad">玻璃大屏已转入封锁态。点「等待收容局响应」结束倒计时，闸门与队列才会恢复。</div>'
        : (S.waited ? '<div class="rec hi">收容局响应已完成，封锁解除，队列恢复。</div>' : '');
      return ov('应 急 控 制 面 板', `${rows}${tip}`,
        `${btn('打开保护罩','emergency','cover',S.cover?'disabled class="on"':'class="warn"')}
         ${btn('紧急封闭','emergency','seal',(!S.cover||S.sealed)?'disabled':'class="warn"')}
         ${btn('切断广播','emergency','radio',(!S.cover||S.radio)?'disabled':'')}
         ${btn('静默封门','emergency','silent',(!S.cover||S.silent)?'disabled':'')}
         ${btn('等待收容局响应','emergency','wait',S.sealed?'class="primary"':(S.waited?'disabled class="on"':'disabled'))}${back}`);
    }
    case 'archive': {
      const tabs = ['图鉴','关系','成就'].map(x=>btn(x,'archiveTab',x,S.archiveTab===x?'class="on"':'')).join('');
      let body = '';
      if (S.archiveTab === '图鉴') {
        const ks = Object.keys(S.meta.codex);
        body = `<table><tr><th>编号</th><th>遇见</th><th>正确处置</th><th>上报收容</th><th>放过</th></tr>
          ${ks.length ? ks.map(k=>`<tr><td>${k}</td>${['遇见','正确处置','上报收容','放过'].map(x=>`<td>${S.meta.codex[k][x]}</td>`).join('')}</tr>`).join('') : '<tr><td colspan="5">尚无记录</td></tr>'}</table>`;
      }
      if (S.archiveTab === '关系') body = `<div class="desc">${DATA.persons.map(p=>`${p.name}　${S.unlocked[p.name]?(S.stages[p.name]||'未识'):'锁闭'}`).join('\n')}</div>`;
      if (S.archiveTab === '成就') body = `<div class="desc">${S.meta.achievements.length ? S.meta.achievements.join('\n') : '尚无记录。'}\n调令 ${S.meta.edicts.length} 份　留痕 ${S.traces.length} 条</div>`;
      return ov('档 案', `<div class="screens">${tabs}</div>${body}`,
        `${btn('导出存档码','export')}${btn('导入存档码','import')}${btn('复制种子码','seed')}${btn('查看调令记录','ordersRec')}
         ${btn('设置 · 文字速度 '+S.textSpeed,'setting','文字速度')}${btn('设置 · 点选','setting','点选')}${btn('设置 · 合成音效音量 '+S.audio,'setting','合成音效音量')}${back}`);
    }
    case 'export': return ov('导 出 存 档 码', `<textarea id="codeBox" readonly>${esc(btoa(unescape(encodeURIComponent(JSON.stringify(S)))))}</textarea>`, back);
    case 'import': return ov('导 入 存 档 码', '<textarea id="codeBox" placeholder="粘贴存档码"></textarea>', `${btn('导入','importDo','','class="primary"')}${back}`);
    case 'seed': return ov('种 子 码', `<div class="desc">同一种子码可复现同一班；随存档码一起传给朋友即可。</div><textarea id="codeBox" readonly>${esc(seedCode())}</textarea>`, back);
    case 'ordersRec': return ov('调 令 记 录', S.meta.edicts.length
      ? S.meta.edicts.map(e=>`<div class="field"><span>第 ${e.cycle} 周目 · ${esc(e.ending)}</span><span>${esc(e.choice)} · 声望 ${e.repute}</span></div>`).join('')
      : '<div class="desc">尚无记录。</div>', back);
    case 'diffView': {
      const rp = DATA.reports[repKey()];
      return ov('出 入 差 值', rp?.diff
        ? `<div class="field"><span>与出楼基线差值 / 官方阈值 / 是否异常</span><span>${rp.diff.join(' / ')}</span></div>`
        : '<div class="desc">未取出楼基线，无差值。</div>', back);
    }
    case 'unreturnedView': return ov('未 回 楼 名 单 · 逾 期 查 询', S.unreturnedList.length ? S.unreturnedList.map(x=>`<div class="rec hi">${esc(x)}　逾期挂账，待收容局查询</div>`).join('') : '<div class="desc">名单为空，无逾期挂账。</div>', back);
    case 'publicArchive': return ov('公 开 规 程 存 档', `<div class="desc">${esc(DATA.brief.fragment)}\n${esc(DATA.brief.edition)}</div>`, back);
    case 'restItem': return ov(S.confirm, `<div class="desc">${S.confirm === '柜子' && S.parcel ? '柜子：' + esc(S.parcel) : esc(S.indoor) + '。'}</div>`, back);
    case 'reception': {
      const name = S.visitor || '沈砚', p = DATA.persons.find(x=>x.name===name), b = bond(name);
      const rows = [['姓名',name],['档案登记职务',p.job],['阶段',b.stage],['出现节点',p.node]]
        .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
      const story = name === '沈砚' ? `<div class="story">${esc(DATA.story)}</div>` : '';
      const keys = `${b.stage === '私函' ? btn('应允','consent','','class="primary"') : ''}
        ${name === '沈砚' ? btn('跟他走','withHim','','class="primary"') : ''}
        ${btn('回休息室','sub','rest')}${back}`;
      return ov('接 待', rows + story, keys);
    }
    case 'romance': {
      const c = S.romanceCard, name = S.romanceName;
      const p = DATA.persons.find(x => x.name === name);
      const ui = ROMANCE_UI[name] || '';
      return ov(name, `<div class="r-head">${portrait(name, true)}<div class="r-meta">
          <div class="field"><span>档案登记职务</span><span>${esc(p?.job || '')}</span></div>
          <div class="field"><span>关系</span><span>${esc(S.stages[name] || '')}</span></div>
          <div class="field"><span>界面状态</span><span>${esc(ui)}</span></div>
          ${S.giftLast ? `<div class="field hi"><span>信用点</span><span>+${S.giftLast} · 已入账</span></div>` : ''}
        </div></div>
        <div class="story">${esc(c?.x || '')}</div>
        <div class="hint">已读 ${S.romanceSeen.length} 条 / 全池 ${Object.values(DATA.romance).reduce((s,a)=>s+a.length,0)} 条</div>`,
        `${btn('收起','romanceClose','','class="primary"')}`);
    }
    case 'plot': {
      const name = S.relationPick || '沈砚';
      const read = S.romanceSeen.filter(id => id.startsWith(name + '|'))
        .map(id => DATA.romance[name][+id.split('|')[1]]);
      return ov(`${name} · 剧 情`, read.length
        ? read.map((e, i) => `<div class="field"><span>${esc(e.t)} · 第 ${i+1} 条</span><span>已读</span></div><div class="story">${esc(e.x)}</div>`).join('<div class="desc">—</div>')
        : '<div class="desc">还没有剧情记录。</div>', back);
    }
    case 'settle': {
      const prog = (S.shift - 1) % TUNE.shiftPerWeek + 1;
      const pay = S.shift % TUNE.shiftPerWeek === 0;
      const weekly = TUNE.wage * TUNE.shiftPerWeek;
      return ov('班 次 结 算 单',
        [['周目',S.cycle],['班次',S.shift],['时段',S.period],['队列处置',`${DATA.queue.length} 位`],
         ['岗位','门岗查验员 · 危险岗位津贴已计入周薪'],
         ['本周',`${prog}/${TUNE.shiftPerWeek} 班`],
         ['周薪',pay ? `+${weekly} · 本班结薪` : `${weekly} · 本周第 ${prog} 班，待发`],
         ['违规记录',S.violations],
         ['本周违规罚款',pay ? `-${S.weekViolations * TUNE.fine} · 本周结扣` : `${S.weekViolations} 条，发薪时扣`],
         ['信用点',S.credits],['体力',S.stamina],['理智',S.sanity],['声望',S.repute],
         ['关系记录',S.storySeen?'本班有人找你，已接待。':'—']]
          .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join(''),
        `${btn('进入下一班','reset','','class="primary"')}`);
    }
    case 'edict': {
      const rows = [['结案',S.lastEnding],['周目',S.cycle],['班次',S.shift],['声望折算',`${S.repute} → 起始职务与初始资源`],['永久保留','图鉴进度、关系记录、关键选择印记、成就、种子挑战记录、调令记录'],['周目重置','信用点、体力、理智、怀疑值、当前职务']]
        .map(([k,v])=>`<div class="field"><span>${k}</span><span>${esc(v)}</span></div>`).join('');
      const opts = [
        ['换基地','调往另一处居民基地，门禁流程不变，纸档与在册名单换一套'],
        ['换岗位','改任复核、督察或内闸，可见的文书与权限不同'],
        ['换时段','改值凌晨班，队列与班次编号重新起算'],
        ['时间跳跃','跳过前期班次，按当前进度直接从后期轮值开始'],
      ].map(([k,t])=>`<div class="field"><span>${k}</span><span>${esc(t)}</span></div>`).join('');
      return ov('调 令 · 结 案 报 告', rows + `<div class="story">${esc(POOL.endings[S.lastEnding] || '')}</div>` + `<h3 style="font-size:11px;color:var(--dim);font-weight:normal;letter-spacing:2px;border-bottom:1px solid var(--line);padding-bottom:6px">新 委 派</h3>` + opts,
        ['换基地','换岗位','换时段','时间跳跃'].map(x=>btn(x,'edict',x,'class="primary"')).join(''));
    }
    case 'event': {
      const e = S.event;
      const from = { 巡查:'收容局 移送执勤科', 挂账:'收容局 移送执勤科', 校准:'门禁技术保障科',
                     备案:'管理局 身份文书处', 通缉:'异常实体管理局', 交接:'第叁居民基地 门禁署',
                     天气:'第叁居民基地 门禁署', 存档:'管理局 规程司' }[e.tag] || '异常实体管理局';
      return ov(e.t, `<div class="story">${esc(e.x)}</div>
        <div class="field"><span>来文</span><span>${esc(from)}</span></div>
        <div class="field"><span>标签</span><span>${esc(e.tag)}</span></div>`, `${btn('确认已阅','eventRead','','class="primary"')}`);
    }
  }
  return '';
}

/* ---------- 动作 ---------- */
function act(a, v) {
  S.inkFresh = false;
  const q = cur();
  sfx(sfxKind(a, v));
  switch (a) {
    case 'titleNew': TITLE_NOTE = ''; enterGame(null, '新委派已下发。'); return;
    case 'titleContinue': {
      const x = load(); if (!x) return;
      TITLE_NOTE = ''; enterGame(x, '已接着上次的班次。'); return;
    }
    case 'titleSave': {
      try { localStorage.setItem(SLOT_KEY, JSON.stringify(S)); TITLE_NOTE = '已存档到本机存档位。'; }
      catch (e) { TITLE_NOTE = '本机存档写入失败。'; }
      render(); return;
    }
    case 'titleLoad': {
      const x = slotLoad(); if (!x) return;
      TITLE_NOTE = ''; enterGame(x, '已读取本机存档位。'); return;
    }
    case 'tab': S.tab = v; S.sub = ''; break;
    case 'sub': S.sub = v; S.ov = ''; if (v === '') S.tab = 'off'; break;
    case 'top': S.ov = v; S.confirm = ''; break;
    case 'close': close(); return;
    case 'briefRead': {
      S.briefRead = true;
      unlock(DATA.brief.signer, '简报署名');
      unlock('周循', '班前简报校准说明值班号');
      note(`简报已阅。署名：${DATA.brief.sign}。`);
      S.ov = '';
      if (S.extreme && maybeRomance('天气日')) return;
      if (!DATA.queue.length) maybeReception();
      close(); return;
    }
    case 'next': {
      if (S.qi >= DATA.queue.length - 1) return;
      S.qi++; S.phase = cur().kind;
      Object.assign(S, { collected:false, stampChecked:false, asked:[], catalogued:false, stamped:null, gateOpen:false, writeoff:false });
      S.paper = { id:'', sign:false, marked:false, doubt:false, fold:0, back:false };
      S.term = { screen:1, bill:false, stub:false, archived:false, diff:false, unreturned:false, refreshed:false };
      S.report = { compared:false, doubt:false, read:false, review:'' };
      S.delivered = false; S.phoneCard = null;
      S.orders.forEach(o => { if (o.st === '待送达' && !(S.extreme && o.delay)) o.st = '已到门口'; });
      if (S.orders.some(o => o.st === '已到门口')) S.delivered = true;
      S.ov = 'report'; note(`下一位：${cur().kind} · ${cur().name} · ${cur().id}。机器报告单弹出。`);
      if (cur().entity) {
        markCodex(cur().entity, '遇见');
        if (cur().entity === 'Ω0') unlock('祁野', '封锁事件 / 封锁令签字栏');
        if (cur().entity === 'A1' && cur().name === '江予') unlock('江予', '普通出楼队列，身份证件姓名栏');
      }
      break;
    }
    case 'collect': if (!q) return; S.collected = true;
      note(S.phase === '出楼' ? '递交位：身份证件、出楼申请单·居民联。' : '递交位：身份证件、回楼核验单（盖章件）。'); break;
    case 'checkStamp': if (S.phase !== '回楼') return; S.stampChecked = true; note('核章：章样、盖章班次、编号、有效期。'); break;
    case 'ask': if (!q || !S.collected) return; if (!S.asked.includes(+v)) S.asked.push(+v);
      note((DATA.asks[q.id]?.[S.phase] || [])[+v-1] || ''); break;
    case 'catalog': S.catalogued = true; S.ov = 'catalog'; S.confirm=''; break;
    case 'stamp': if (!S.collected || S.stamped || S.deputy) return; S.confirm = v; S.ov = 'confirmStamp'; break;
    case 'stampDo': {
      S.stamped = S.confirm; S.ov = ''; S.confirm = '';
      const expect = expectedOf(q);
      const ok = S.stamped === expect;
      if (!ok) { S.violations++; S.weekViolations++; S.suspicion++; S.repute = Math.max(0, S.repute - 4); }
      else S.repute += 3;
      if (q.entity) {
        if (ok) markCodex(q.entity, '正确处置');
        if (S.stamped === '上报收容局章') { markCodex(q.entity, '上报收容'); unlock('林屿', '上报收容局后移送单操作人栏'); }
        if (S.stamped === '放行章') markCodex(q.entity, '放过');
      }
      S.stance += S.stamped === '放行章' ? -1 : 1;
      S.inkFresh = true;
      note(`落章：${S.stamped}。不可逆。章样已压在桌面文书上。`);
      if (q) S.roster[q.id] = Object.assign({}, S.roster[q.id] || {}, {
        stampName: S.stamped, stampShift: S.shift,
      });
      if (S.stamped === '放行章' && S.phase === '出楼') {
        S.unreturnedList.push(q.name); S.stampStub = `第 ${S.shift} 班 · 第 ${S.qi+1} 位`;
      }
      break;
    }
    case 'gate': {
      if (S.stamped !== '放行章' || S.gateOpen) return;
      if (v === '开内闸' && !S.stampChecked) return;
      S.gateOpen = true; note(`${v}。`); advanceOrders();
      if (v === '开外闸' && q) {
        const rows = DATA.scan[q.id]?.out || DATA.scan[q.id]?.[q.kind];
        const baseline = (rows||[]).map(x=>x[1]);
        S.baselines[q.id] = { rows: baseline, shift: S.shift };
        S.roster[q.id] = Object.assign({}, S.roster[q.id] || DATA.residents[q.id], {
          baseRows: baseline, stubShift: S.shift, entity: q.entity || null,
        });
        if (!S.pendingIds.includes(q.id)) S.pendingIds.push(q.id);
        prunePending();
        DATA.queue.forEach((item, i) => {
          if (item.id === q.id && item.kind === '回楼') {
            const rr = DATA.scan[q.id]['回楼'];
            DATA.reports[`${q.id}|回楼`].diff = diffOf(rr, baseline);
          }
        });
        note('回楼核验单已盖章交居民带走，屏二记出楼时间戳与读数基线。');
      }
      break;
    }
    case 'writeoff': {
      if (S.phase !== '回楼' || !S.gateOpen || S.writeoff) return;
      S.writeoff = true;
      S.unreturnedList = S.unreturnedList.filter(x => x !== q.name);
      S.pendingIds = S.pendingIds.filter(x => x !== q.id);
      delete S.roster[q.id];
      note('挂账核销。');
      if (S.qi >= DATA.queue.length - 1) maybeReception();
      break;
    }
    case 'pickup': {
      const o = S.orders.find(x => x.st === '已到门口'); if (!o) return;
      o.st = '已取件'; S.parcel = o.name; S.delivered = false;
      const g = DATA.goods.find(x => x.name === o.name);
      if (g?.eff) applyEffect(g.eff);
      note(`取件：${o.name}，收进休息室柜子。`);
      if (maybeRomance('取件')) return;
      maybeReception(); break;
    }
    case 'romanceClose': close(); return;
    case 'eventOpen': if (!S.event || S.eventSeen) return; S.ov = 'event'; S.confirm=''; break;
    case 'eventRead': S.eventSeen = true; close(); return;
    case 'endShift': if (S.deputy) return; advanceOrders(); S.ov = 'settle'; S.confirm=''; break;
    case 'nextShift': advanceOrders(); S.ov = 'settle'; S.confirm=''; break;
    case 'reception': if (!S.reception) return;
      S.storySeen = true; S.reception = false; S.confirm='';
      if (S.stages[S.visitor] === '已应允' && openRomance(S.visitor, '接待')) return;
      if (S.visitor === '沈砚') { setStage('沈砚', '私函'); S.deputy = true; note('本班由门禁署代班员接替，门岗查验员即刻离岗。'); }
      else if (S.visitor) { const b = bond(S.visitor); if (b.stage === '公务') setStage(S.visitor, '私函'); }
      S.ov = 'reception'; break;
    case 'consent': {
      const name = S.visitor; if (!name) return;
      setStage(name, '已应允'); bond(name).marks.push('应允');
      bond(name).logs.unshift('已应允'); if (bond(name).logs.length > 8) bond(name).logs.pop();
      note(`${name}：已应允。`); S.ov = ''; break;
    }
    case 'withHim': if (!S.deputy) return; S.withHim = true; S.ov = 'settle'; S.confirm=''; break;
    case 'phone': {
      const q = cur(); if (!q || S.phoneLeft <= 0) return;
      const c = DATA.residents[q.id] || {}, h = c.home || { occupied: false, odd: false };
      const r = rng(shiftSeed() + '|phone' + (TUNE.phonePerShift - S.phoneLeft));
      const pool = !h.occupied ? POOL.phone.none
        : (h.odd && q.kind === '回楼' ? POOL.phone.odd : POOL.phone[q.kind === '回楼' ? 'back' : 'out']);
      const reply = pool[Math.floor(r() * pool.length)];
      S.phoneLeft--; S.phoneCard = { occupied: h.occupied, reply };
      S.ov = 'phone'; S.confirm = '';
      note(`拨号：${c.zone || '—'} · ${q.id}。`); break;
    }
    case 'phoneNote': {
      if (!S.phoneCard) return;
      const line = `内线电话：${S.phoneCard.reply}`;
      note(line); S.phoneLog = line; S.ov = ''; break;
    }
    case 'deskBill':
      S.term.bill = true; unlock('许致', '两联骑缝 / 纸档签名口径');
      note('调安保联：已摊到桌面，两联逐项对齐。'); break;
    case 'deskPaper': {
      if (S.flips <= 0 || !q) return;
      S.flips--; S.paper.id = q.id; note(`翻底档：${q.id} 已摊到桌面。翻档剩余 ${S.flips}。`); break;
    }
    case 'paperLookup': {
      if (S.flips <= 0 || !q) return;
      if (S.paper.id === q.id && !S.paper.back) return;
      S.flips--;
      S.paper = { id:q.id, sign:false, marked:false, doubt:false, fold:0, back:false };
      note(`按证件号检索：抽出 ${q.id} 三叠，翻档剩余 ${S.flips}。`); break;
    }
    case 'paperFlip': S.paper.fold = +v; note(`翻到：${['原始申请表副本','签名样本','最新《居民变更记录》'][+v]}。`); break;
    case 'paperSign': if (!S.paper.id || S.paper.back) return;
      S.paper.sign = true; unlock('许致', '两联骑缝 / 纸档签名口径');
      note(`比对签名：居民联签名字样${DATA.residents[S.paper.id]?.signMatch || ''}。`); break;
    case 'paperMark': if (!S.paper.id || S.paper.back) return;
      S.paper.marked = true; note(`《居民变更记录》为准，${DATA.residents[S.paper.id]?.inRegister ? '在册':'不在册'}。`); break;
    case 'paperDoubt': if (!S.paper.id || S.paper.back) return;
      S.paper.doubt = true; note('疑点便签已挂到本次查验记录。'); break;
    case 'paperBack': if (!S.paper.id || S.paper.back) return;
      S.paper.back = true; note('纸档放回，三叠归位，不消耗额外次数。'); break;
    case 'screen': S.term.screen = +v; break;
    case 'securityBill': S.term.bill = true; unlock('许致', '两联骑缝 / 纸档签名口径'); note('调安保联：两联编号、签发章、骑缝、签发日期、字迹逐项对齐。'); break;
    case 'stub': if (!S.stampStub) return; S.term.stub = true; note(`登记盖章存根：${S.stampStub}。`); break;
    case 'report': S.ov = 'report'; S.confirm=''; break;
    case 'compare': S.report.compared = true; S.ov = 'compare'; S.confirm=''; break;
    case 'archiveReport':
      S.term.archived = true; S.stubArchive.push({ no:`报-${S.qi+1}`, stub:S.stampStub || '无存根', shift:S.shift });
      note('归档报告单，并入屏一存根。'); break;
    case 'diff': S.term.diff = true; S.ov = 'diffView'; S.confirm=''; break;
    case 'unreturned': S.term.unreturned = true; S.ov = 'unreturnedView'; S.confirm=''; break;
    case 'refresh': S.term.refreshed = true; note('刷新库状态，同步滞后留痕。'); break;
    case 'reportDoubt': S.report.doubt = true; note('机器报告单：标记疑点，进本次查验记录。'); break;
    case 'reportRead': S.report.read = true; S.ov = ''; note('报告单确认已阅，判定仍在查验台落章。'); break;
    case 'review': S.report.review = v; break;
    case 'emergency': {
      if (v === 'cover' && !S.cover) { S.confirm=''; S.ov='confirmCover'; }
      else if (v === 'seal' && S.cover && !S.sealed) { S.confirm=''; S.ov='confirmSeal'; }
      else if (v === 'radio' && S.cover && !S.radio) { S.radio=true; unlock('祁野', '封锁事件 / 封锁令签字栏'); note('切断广播。'); }
      else if (v === 'silent' && S.cover && !S.silent) { S.silent=true; unlock('祁野', '封锁事件 / 封锁令签字栏'); note('静默封门。'); }
      else if (v === 'wait' && S.sealed) {
        S.waited = true; S.sealed = false; S.sealSec = 0; S.confirm = '';
        S.ov = 'emergency';
        note('收容局响应到达，90 秒倒计时结束，封锁解除，队列恢复。');
      }
      break;
    }
    case 'coverDo': S.cover = true; S.violations++; S.weekViolations++; S.suspicion++;
      S.traces.push(`第 ${S.cycle} 周目 第 ${S.shift} 班 打开保护罩`);
      S.ov='emergency'; S.confirm=''; note('打开保护罩，留痕。'); break;
    case 'sealDo': {
      S.sealed = true; S.gateOpen = false; S.sealSec = 90; S.waited = false;
      S.ov=''; S.confirm='';
      S.traces.push(`第 ${S.cycle} 周目 第 ${S.shift} 班 紧急封闭`);
      note('紧急封闭：内外闸同时落锁，广播转入收容局响应频道，队列暂停。点应急 → 等待收容局响应解除。');
      break;
    }
    case 'offAct': if (v === '休息') S.stamina += 5; if (v === '用餐') S.stamina += 3; if (v === '洗浴') S.sanity += 3; note(`${v}。`); break;
    case 'publicArchive': S.ov='publicArchive'; S.confirm=''; break;
    case 'rest': S.ov='restItem'; S.confirm=v; break;
    case 'shopCat': S.shopCat = v; break;
    case 'order': {
      const g = DATA.goods.find(x=>x.name===v); if (!g || S.credits < g.price) return;
      S.credits -= g.price; S.orders.push({ name:g.name, st:'待送达', delay:S.extreme });
      note(`下单：${g.name}，${g.price} 信用点。待送达。`); break;
    }
    case 'relationPick': S.relationPick = v; break;
    case 'contact': {
      if (!S.relationPick || S.stages[S.relationPick] !== '已应允') return;
      S.visitor = S.relationPick; S.tab='check'; S.sub=''; S.ov='';
      S.reception = !openRomance(S.relationPick, '联系');
      note(`玻璃大屏浮「有人找你」。`); break;
    }
    case 'plot': S.ov='plot'; S.confirm=''; break;
    case 'archiveTab': S.archiveTab = v; break;
    case 'export': S.ov='export'; S.confirm=''; break;
    case 'import': S.ov='import'; S.confirm=''; break;
    case 'importDo': {
      try {
        const t = $('#codeBox').value.trim(); if (!t) break;
        const x = JSON.parse(decodeURIComponent(escape(atob(t))));
        S = healState(Object.assign(fresh(), x, { meta: Object.assign(blankMeta(), x.meta || {}) }));
        syncBonds(); applyShift(); S.ov=''; note('存档码已导入。');
      } catch (e) { note('存档码无法读取。'); }
      break;
    }
    case 'seed': S.ov='seed'; S.confirm=''; break;
    case 'ordersRec': S.ov='ordersRec'; S.confirm=''; break;
    case 'setting': {
      if (v === '文字速度') S.textSpeed = S.textSpeed === '标准' ? '快' : '标准';
      if (v === '合成音效音量') S.audio = S.audio === '开' ? '关' : '开';
      break;
    }
    case 'reset': {
      /* 发薪班不判结局，先让周薪入账；结局留到下一班，免得调令重置吞掉工资 */
      const ending = S.shift % TUNE.shiftPerWeek === 0 ? null : endingCheck();
      if (ending) { S.lastEnding = ending; S.ov = 'edict'; S.confirm=''; break; }
      /* 周薪：每 7 班发一次，罚款只按本周新增违规扣，不重复扣累计值 */
      const paidWeek = Math.ceil(S.shift / TUNE.shiftPerWeek);
      const pay = S.shift % TUNE.shiftPerWeek === 0 && S.lastPayWeek !== paidWeek;
      if (pay) {
        const weekly = TUNE.wage * TUNE.shiftPerWeek;
        const fine = S.weekViolations * TUNE.fine;
        S.credits = Math.max(0, S.credits + weekly - fine);
        S.lastPayWeek = paidWeek; S.weekViolations = 0;
        note(`第 ${paidWeek} 周周薪 ${weekly}，扣本周违规 ${fine}，已入账。`);
      }
      S.shift++; S.qi = -1; S.phase = ''; S.settled = false;
      S.flips = TUNE.flips; S.romanceShiftCount = 0; S.romanceState = [];
      S.cover=false; S.sealed=false; S.radio=false; S.silent=false; S.waited=false; S.sealSec=0;
      S.phoneLeft = TUNE.phonePerShift; S.phoneCard = null; S.phoneLog = '';
      S.deputy=false; S.withHim=false; S.reception=false; S.storySeen=false; S.briefRead=false;
      S.stamped=null; S.gateOpen=false; S.writeoff=false; S.stampStub='';
      S.repute += TUNE.reputePerShift; S.stamina = Math.max(0, S.stamina - 6); S.sanity = Math.max(0, S.sanity - 2);
      applyShift(); advanceOrders();
      unlock(DATA.brief.signer, '当日指令落款');
      unlock('陆叙', '当日指令落款');
      unlock('晏照', '屏三特殊通行备案 / 公众人物队列');
      maybeEvent();
      S.ov='brief'; note(`第 ${S.shift} 班简报已下发。`);
      if (maybeRomance('结算后')) { S.romanceQueue = 'brief'; }
      break;
    }
    case 'edict': applyInherit(v); break;
  }
  render();
}

function advanceOrders() {
  S.orders.forEach(o => { if (o.st === '待送达' && !(S.extreme && o.delay)) o.st = '已到门口'; });
  if (S.orders.some(o => o.st === '已到门口')) S.delivered = true;
}

const ROMANCE_UI = {
  '沈砚':'本班由门禁署代班员接替 · 印章位锁住',
  '陆叙':'简报屏已暗 · 当日指令以门岗签发为准',
  '祁野':'外闸已清 · 状态灯转绿',
  '林屿':'移送存根已接走 · 逾期查询撤销',
  '许致':'纸档核销页已换 · 翻档次数未消耗',
  '周循':'屏一 已校准 · 报告单无越界行',
  '晏照':'公众人物队列已清 · 特殊通道关闭',
  '江予':'队列 1/1 · 室外预警未解除',
};
function readyNames() {
  return DATA.romance ? Object.keys(DATA.romance).filter(n => S.stages[n] === '已应允') : [];
}
function romancePool(name, t) {
  return (DATA.romance[name] || []).map((e, i) => ({ ...e, id: name + '|' + i }))
    .filter(e => !S.romanceSeen.includes(e.id) && (!t || e.t === t));
}
function applyRomanceUI(name) {
  const line = ROMANCE_UI[name];
  if (line && !S.romanceState.includes(line)) S.romanceState.push(line);
  if (name === '许致') S.flips = Math.min(TUNE.flipsCap, S.flips + 1);
  if (name === '周循') S.term.refreshed = true;
}
/* 男主主动转信用点：不设索要按键，弹层里一行入账记录，每位每周目有次数上限 */
function maybeGift(name) {
  S.giftLast = 0;
  if ((S.gifts[name] || 0) >= TUNE.giftsPerCycle) return;
  const r = rng(shiftSeed() + '|gift' + S.romanceSerial);
  if (r() > TUNE.giftChance) return;
  const amount = TUNE.giftBy[name] || 120;
  S.credits += amount;
  S.gifts[name] = (S.gifts[name] || 0) + 1;
  S.giftLast = amount;
  note(`${name}转了 ${amount} 信用点过来，已入账。`);
}
function openRomance(name, t) {
  if (!name || S.stages[name] !== '已应允') return false;
  S.lastRomanceName = name;
  let pool = romancePool(name, t);
  if (!pool.length && t) pool = romancePool(name);
  if (!pool.length) return false;
  const r = rng(shiftSeed() + '|rom' + S.romanceSerial);
  const card = pool[Math.floor(r() * pool.length)];
  S.romanceSerial++;
  S.romanceSeen.push(card.id);
  S.romanceCard = card; S.romanceName = name;
  applyRomanceUI(name);
  maybeGift(name);
  if (S.ov && S.ov !== 'romance') S.romanceQueue = S.ov;
  S.ov = 'romance'; S.confirm = '';
  note(`「有人找你」 · ${name}。`);
  render();
  return true;
}
/* 六类触发点中按概率挑一位，一次只弹一条 */
function maybeRomance(t, chance) {
  const names = readyNames();
  if (!names.length) return false;
  if ((S.romanceShiftCount || 0) >= TUNE.romancePerShift) return false;
  const r = rng(shiftSeed() + '|' + t + S.romanceSerial);
  if (r() > (chance === undefined ? (TUNE.romanceChance[t] ?? .5) : chance)) return false;
  const others = names.length > 1 ? names.filter(n => n !== S.lastRomanceName) : names;
  const name = pick(r, others);
  const ok = openRomance(name, t);
  if (ok) S.romanceShiftCount = (S.romanceShiftCount || 0) + 1;
  return ok;
}

function applyEffect(e) {
  if (e.drift) S.equip.drift = Math.max(-0.15, (S.equip.drift || 0) + e.drift);
  if (e.flips) S.flips = Math.min(TUNE.flipsCap, S.flips + e.flips);
  if (e.stamina) S.stamina = Math.min(100, S.stamina + e.stamina);
  if (e.sanity) S.sanity = Math.min(100, S.sanity + e.sanity);
  if (e.suspicion) S.suspicion = Math.max(0, S.suspicion + e.suspicion);
  const bits = [];
  if (e.drift) bits.push('漂移范围已收窄');
  if (e.flips) bits.push('翻档次数加一');
  if (e.stamina) bits.push('体力已恢复');
  if (e.sanity) bits.push('理智已恢复');
  if (e.suspicion) bits.push('怀疑值已下调');
  if (bits.length) note(bits.join('，') + '。');
}

/* 班次间隙：已应允的人可随机来找；极端天气日照常可来 */
function maybeReception() {
  const ready = readyNames();
  const r = rng(shiftSeed() + '|visit' + S.qi);
  if (ready.length && r() < .5 && maybeRomance('随机', 1)) { maybeEvent(); return; }
  const pool = ready.length ? ready : DATA.persons.filter(p => S.unlocked[p.name]).map(p => p.name);
  if (pool.length && r() < .45) { S.visitor = pick(r, pool); S.reception = true; note('玻璃大屏浮「有人找你」。'); }
  maybeEvent();
}

/* 事件池：只挂在主控界面浮条与通报弹层，不打断队列 */
function maybeEvent() {
  if (S.event && !S.eventSeen) return;
  const r = rng(shiftSeed() + '|event' + S.eventSerial);
  let pool = POOL.events.concat();
  if (S.extreme) pool = pool.concat([POOL.events[7], POOL.events[7]]);
  if (S.unreturnedList.length) pool = pool.concat([POOL.events[3]]);
  if (DATA.brief.wanted !== '本班无') pool = pool.concat([POOL.events[4]]);
  if (r() > TUNE.eventChance) return;
  const e = pick(r, pool);
  S.event = e; S.eventSeen = false; S.eventSerial++;
  note('玻璃大屏浮「管理局通报」。');
  if (e.tag === '备案') unlock('晏照', '屏三特殊通行备案 / 公众人物队列');
  if (e.tag === '挂账') note(`收容局查询：未回楼名单 ${S.unreturnedList.join('、')}。`);
  if (e.tag === '通缉') note(`屏三挂上通缉编号 ${DATA.brief.wanted}。`);
}

function render() {
  $('#status').innerHTML = statusHTML();
  $('#glass').className = (S.sealed ? 'sealed ' : '') + (S.gateOpen ? 'open ' : '') + (S.extreme ? 'extreme' : '');
  $('#glass').innerHTML = glassHTML();
  const map = { check:'查验台', paper:'纸档', terminal:'终端', off:'下班' };
  $('#tabs').innerHTML = Object.keys(map).map(k => btn(map[k], 'tab', k, S.tab === k ? 'class="on"' : '')).join('');
  $('#content').innerHTML = ({ check:checkHTML, paper:paperHTML, terminal:terminalHTML, off:offHTML })[S.tab]();
  $('#overlay').innerHTML = overlayHTML();
  $('#title').className = TITLE ? 'show' : '';
  $('#title').innerHTML = TITLE ? titleHTML() : '';
  save();
}

/* ---------- 合成音效 ---------- */
let audioCtx = null;
function ctx() {
  if (S.audio !== '开') return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}
function tone(freq, dur, type = 'sine', gain = .05, delay = 0) {
  const ac = ctx(); if (!ac) return;
  const t0 = ac.currentTime + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + .008);
  g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + .02);
}
function noise(dur, gain = .05, delay = 0, cutoff = 1200) {
  const ac = ctx(); if (!ac) return;
  const t0 = ac.currentTime + delay, len = Math.ceil(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = buf; f.type = 'lowpass'; f.frequency.value = cutoff;
  g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t0);
}
function sfx(kind) {
  if (S.audio !== '开') return;
  switch (kind) {
    case 'tap': tone(460, .035, 'square', .012); break;
    case 'scan': tone(880, .08, 'sine', .04); tone(1320, .06, 'sine', .025, .09); break;
    case 'stamp': noise(.09, .07, 0, 900); tone(140, .12, 'triangle', .05); break;
    case 'gate': noise(.55, .04, 0, 520); tone(88, .3, 'sine', .03, .06); break;
    case 'alarm': [0, .22, .44].forEach((d, i) => tone(i % 2 ? 660 : 880, .18, 'square', .04, d)); break;
    case 'paper': noise(.1, .018, 0, 2400); break;
    case 'chime': tone(660, .1, 'sine', .03); tone(990, .12, 'sine', .02, .09); break;
  }
}
function sfxKind(a, v) {
  if (a === 'stampDo' || a === 'stub') return 'stamp';
  if (a === 'next' || a === 'reportRead') return 'scan';
  if (a === 'gate') return 'gate';
  if (a === 'sealDo' || a === 'coverDo') return 'alarm';
  if (a === 'pickup' || a === 'consent' || a === 'edict' || a === 'contact' || a === 'reception' || a === 'phone') return 'chime';
  if (['paperLookup','paperFlip','paperSign','paperMark','paperBack','catalog','report','compare','archiveReport','review','eventOpen'].includes(a)) return 'paper';
  return 'tap';
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (t && !t.disabled) act(t.dataset.act, t.dataset.v);
});

syncBonds();
applyShift();
if (!S.ov) S.ov = 'brief';
render();
