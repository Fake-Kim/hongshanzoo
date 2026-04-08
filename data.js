// data.js - 红山物语 游戏数据
const SPECIES={
'亚洲象':{emoji:'🐘',type:'哺乳类',diet:'草食',social:'群居',needs:{temp:[18,32],idealDiet:['干草','水果','树枝']},
  habitat:{name:'亚热带丛林馆',icon:'🌴',scenes:['水泥地+铁栏杆','绿化+水池','沙浴区+遮阳伞','沉浸式雨林+溪流'],desc:['大象焦虑踱步','基本需求满足','展现自然行为','仿佛回到丛林']},
  facts:'亚洲象体重达5吨，智力极高，能识别镜中自己。象群由年长母象领导，通过次声波交流，传播距离达10公里。红山为大象配备遮阳伞和沙浴区。',
  trivia:[{q:'亚洲象孕期约多久？',opts:['6个月','12个月','22个月','36个月'],ans:2,ex:'约22个月，陆生哺乳动物最长。'}]},
'金钱豹':{emoji:'🐆',type:'哺乳类',diet:'肉食',social:'独居',needs:{temp:[5,30],idealDiet:['整鸡','牛肉','兔子']},
  habitat:{name:'山地密林馆',icon:'🏔️',scenes:['铁笼+水泥地','攀爬架+假山','串场通道+气味区','多层立体+密林+岩壁'],desc:['豹子焦虑踱步','开始展现天性','自主选场，压力降低','宛如山林之王']},
  facts:'金钱豹是中国特有豹亚种，国家一级保护动物，出色的攀爬者，能把猎物拖上树防抢。红山通过调整食谱——从单一牛肉改为整鸡、兔子等多样化食物——显著改善豹子健康。',
  trivia:[{q:'红山的豹子"桃子"最爱待在哪？',opts:['水池边','天猫通道上','洞穴里','树顶'],ans:1,ex:'桃子最爱天猫通道，视野好又凉快。'}]},
'红猩猩':{emoji:'🦧',type:'灵长类',diet:'杂食',social:'半群居',needs:{temp:[20,30],idealDiet:['水果','坚果','榴莲']},
  habitat:{name:'非洲雨林馆',icon:'🌿',scenes:['室内铁笼','攀爬绳网+轮胎','益智设施+筑巢材料','7000㎡雨林馆·空调地暖'],desc:['行为刻板','有攀爬空间','开始筑巢','自由攀爬筑巢']},
  facts:'红猩猩与人类共享97%DNA，能制作工具——用树枝钓蚂蚁、用大叶当伞。红山耗时七年建成7000㎡雨林馆，配备空调、地暖与新风系统。',
  trivia:[{q:'红猩猩与人类DNA相似度？',opts:['80%','90%','97%','99%'],ans:2,ex:'共享约97%基因。'}]},
'细尾獴':{emoji:'🦡',type:'哺乳类',diet:'杂食',social:'群居',needs:{temp:[20,35],idealDiet:['昆虫','蛋类']},
  habitat:{name:'沙漠瞭望馆',icon:'🏜️',scenes:['普通展区','沙地+小土丘','挖掘区+瞭望台','玻璃金字塔+自挖洞穴'],desc:['缺乏刺激','开始挖掘','哨兵行为出现','自然状态的獴群']},
  facts:'细尾獴分工明确：有"哨兵"站岗放哨，不同叫声代表不同威胁——天上的鹰和地面的蛇叫声不同。红山设计了玻璃金字塔展区，游客以低视角观察减少干扰。',
  trivia:[{q:'细尾獴"哨兵"负责什么？',opts:['觅食','站岗放哨','照顾幼崽','挖洞'],ans:1,ex:'哨兵站高处警戒，发现天敌时发出不同警报。'}]},
'丹顶鹤':{emoji:'🦩',type:'鸟类',diet:'杂食',social:'配对',needs:{temp:[0,28],idealDiet:['小鱼','谷物','昆虫']},
  habitat:{name:'湿地鹤苑',icon:'🌾',scenes:['铁丝网围栏','浅水区+草地','湿地模拟+隐蔽带','开阔湿地+芦苇荡'],desc:['关节受损','基本满足','展现求偶舞蹈','微型湿地，优雅起舞']},
  facts:'丹顶鹤是"仙鹤"原型，寿命60-70年，终身配对。求偶时跳"鹤舞"——展翅、跳跃、对鸣。红山为断嘴丹顶鹤3D打印假喙，体现"每个生命都值得尊重"。',
  trivia:[{q:'红山为断嘴丹顶鹤做了什么？',opts:['安乐死','3D打印假喙','人工喂食','放归'],ans:1,ex:'用3D打印定制假喙让它重新自主进食。'}]},
'赤狐':{emoji:'🦊',type:'哺乳类',diet:'杂食',social:'独居',needs:{temp:[-5,30],idealDiet:['小鼠','浆果','蛋类']},
  habitat:{name:'本土物种保育区',icon:'🌲',scenes:['普通笼舍','灌木+洞穴','气味探索+落叶堆','林地生境+多洞穴'],desc:['蜷缩角落','偶尔探头','恢复好奇天性','行为完全自然']},
  facts:'赤狐听觉极灵敏，能听到雪下老鼠动静，"鼠跳"捕猎法朝北跳成功率达73%——与地球磁场有关。红山本土区致力于让市民认识身边野生动物。',
  trivia:[{q:'赤狐"鼠跳"朝哪个方向成功率最高？',opts:['南','北','东','随机'],ans:1,ex:'朝北跳成功率73%，可能感知地球磁场。'}]},
'獐':{emoji:'🦌',type:'哺乳类',diet:'草食',social:'独居',needs:{temp:[0,30],idealDiet:['草叶','芦苇','嫩枝']},
  habitat:{name:'江南水岸区',icon:'💧',scenes:['围栏+草地','灌木+小水源','自然地形+芦苇丛','水岸湿地+丰富植被'],desc:['无处躲藏','安全感提升','正常觅食巡逻','原生湿地']},
  facts:'獐是中国特有鹿科动物，雄性没有角但有獠牙般上犬齿。极其胆小，受惊时可能"装死"。红山通过本土区展示，让市民认识这种"最熟悉的陌生动物"。',
  trivia:[{q:'雄性獐的特殊之处？',opts:['巨大的角','没角但有獠牙','会变色','能飞'],ans:1,ex:'雄獐上犬齿外露形成獠牙，用来争斗。'}]},
'狼':{emoji:'🐺',type:'哺乳类',diet:'肉食',social:'群居',needs:{temp:[-10,28],idealDiet:['整鸡','羊肉','牛骨']},
  habitat:{name:'北境荒原',icon:'🌙',scenes:['铁栅栏+硬地','挖洞区+骨头','猎食模拟+嚎叫区','开阔荒原+洞穴群+猎场'],desc:['精神萎靡','恢复部分野性','等级重建，嚎叫此起彼伏','自由驰骋捕猎']},
  facts:'狼群有严格社会等级，由头狼夫妻领导，通过嚎叫、体态和气味沟通。红山的狼群被允许自由打洞、埋伏捕食飞入场馆的野喜鹊，保持了难得的野性行为。',
  trivia:[{q:'红山狼群被允许做什么？',opts:['散步出园','捕食飞入的野喜鹊','与游客互动','看电视'],ans:1,ex:'允许保持自然捕猎行为，维持宝贵野性。'}]},
};

const ENRICH_CATALOG={
'环境丰容':[
  {name:'原生植被种植',cost:800,mood:8,stress:-5,health:2,sci:1,desc:'模拟原生栖息地植被'},
  {name:'水池/沙浴区',cost:1200,mood:10,stress:-8,health:3,sci:1,desc:'水浴或沙浴的自然乐趣'},
  {name:'洞穴与隐蔽所',cost:600,mood:7,stress:-12,health:1,sci:0,desc:'提供"不被看见"的安全感'},
  {name:'自然地形改造',cost:1500,mood:12,stress:-6,health:2,sci:2,desc:'起伏山坡、溪流、岩壁'},
],'食物丰容':[
  {name:'益智取食器',cost:400,mood:9,stress:-7,health:2,sci:2,desc:'动脑觅食，模拟野外'},
  {name:'藏食训练',cost:200,mood:7,stress:-5,health:1,sci:1,desc:'食物藏各处，激发探索'},
  {name:'多样化食谱',cost:500,mood:8,stress:-3,health:5,sci:1,desc:'参照野外食谱调整'},
  {name:'季节性食物',cost:350,mood:6,stress:-2,health:2,sci:0,desc:'夏天榴莲、秋天坚果'},
],'行为丰容':[
  {name:'串场通道',cost:2000,mood:15,stress:-14,health:3,sci:3,desc:'自主选择活动场'},
  {name:'气味丰容',cost:150,mood:6,stress:-4,health:0,sci:1,desc:'不同气味引发探索'},
  {name:'社群互动管理',cost:300,mood:8,stress:-6,health:1,sci:2,desc:'科学管理社交关系'},
  {name:'攀爬运动设施',cost:900,mood:11,stress:-8,health:4,sci:1,desc:'满足运动天性'},
]};

const RESCUE_LIST=[
  {species:'刺猬',emoji:'🦔',story:'路边受伤刺猬，腿部擦伤脱水',cost:300,fact:'刺猬有5000-7000根刺，一晚能吃200多只害虫，是城市生态系统重要成员。'},
  {species:'领角鸮',emoji:'🦉',story:'翅膀骨折的领角鸮幼鸟，从巢中坠落',cost:500,fact:'领角鸮飞羽边缘有梳齿结构，飞行几乎无声，是完美的夜间猎手。'},
  {species:'穿山甲',emoji:'🐾',story:'从非法贸易中解救的中华穿山甲',cost:1200,fact:'穿山甲是全球走私最严重的哺乳动物，一只每年能吃7000万只蚂蚁和白蚁。'},
  {species:'豹猫',emoji:'🐱',story:'误入城区的幼年豹猫',cost:800,fact:'豹猫是亚洲分布最广的小型野猫，出色的游泳者，常在溪边捕鱼。'},
  {species:'白鹭',emoji:'🕊️',story:'被渔线缠绕的小白鹭',cost:200,fact:'白鹭捕鱼时会用脚搅水把鱼吓出来。其蓑羽曾是帽饰，差点因此灭绝。'},
  {species:'狗獾',emoji:'🦡',story:'被兽夹夹伤的狗獾',cost:600,fact:'獾洞系统可延续使用上百年，多代家族不断扩建，甚至有专门的"厕所间"。'},
  {species:'游隼',emoji:'🦅',story:'撞上玻璃幕墙的游隼',cost:900,fact:'游隼俯冲时速达389公里，是地球最快动物。每年数亿只鸟因撞建筑玻璃死亡。'},
  {species:'貉',emoji:'🦝',story:'小区绿化带发现的受伤貉',cost:350,fact:'貉是犬科唯一会冬眠的动物，近年上海等城市大量出现，成为城市共存议题代表。'},
];

const EVENTS=[
  {title:'🌧️ 连续暴雨',desc:'暴雨导致场馆积水。',choices:[
    {text:'全面排水检修',effect:{money:-800,allStress:3},result:'全部安全'},
    {text:'只修最严重的',effect:{money:-300,allStress:10},result:'部分动物被困扰'}]},
  {title:'📺 央视来访',desc:'央视想拍纪录片。',choices:[
    {text:'限制拍摄区域',effect:{rep:10,visitors:25,edu:5,sci:3},result:'真实呈现引发全国讨论'},
    {text:'全面配合',effect:{rep:4,visitors:50,allStress:10},result:'流量大涨但打扰动物'}]},
  {title:'🎪 商演邀请',desc:'公司出5万租动物做表演。',choices:[
    {text:'坚决拒绝并发声',effect:{rep:18,edu:12,sci:2},result:'园长公开信引爆社交媒体'},
    {text:'婉拒不评论',effect:{rep:3},result:'错失教育机会'}]},
  {title:'🏫 研学团',desc:'300名小学生来研学，学校想让孩子"摸动物"。',choices:[
    {text:'小班深度课程，拒绝触摸',effect:{money:-300,edu:18,rep:8,allStress:2},result:'孩子写下："动物不是给人玩的"'},
    {text:'走马观花式参观',effect:{money:500,edu:3,allStress:6},result:'教育效果为零'}]},
  {title:'🌡️ 极端高温',desc:'连续40℃+。',choices:[
    {text:'全馆降温+冰块丰容',effect:{money:-800,allMood:6,allStress:-10},result:'冰西瓜！动物夏日派对'},
    {text:'关闭部分室外展区',effect:{visitors:-25,allStress:-5},result:'游客少了动物舒服了'}]},
  {title:'💝 企业捐赠',desc:'环保企业提供定向捐赠。',choices:[
    {text:'场馆改造',effect:{money:2500,allMood:5,allHealth:3},result:'全面提升！'},
    {text:'保育研究',effect:{money:1500,rep:12,edu:10,sci:8},result:'研究获突破'}]},
  {title:'🦠 疫病预警',desc:'一只动物连续两天萎靡拒食。',choices:[
    {text:'立即隔离+全园消毒',effect:{money:-1200,allStress:5,sci:3},result:'虚惊一场，防疫流程得到检验'},
    {text:'观察几天',effect:{},result:'希望没事…',riskBad:{prob:.35,effect:{allHealth:-12,rep:-8},result:'延误！疫病扩散！'}}]},
  {title:'🎨 文创上新',desc:'以明星动物为原型的文创。',choices:[
    {text:'精品+科普故事卡',effect:{money:1000,rep:10,edu:8},result:'科普卡成收藏品'},
    {text:'平价走量',effect:{money:2000,rep:4},result:'销量好品牌调性一般'}]},
  {title:'🔬 科研突破',desc:'合作高校发现重要行为学数据。',choices:[
    {text:'公开发表+科普解读',effect:{money:-200,rep:12,edu:15,sci:10},result:'论文登国际期刊'},
    {text:'内部存档',effect:{sci:5},result:'数据安全但失去影响力'}]},
  {title:'🌿 零废弃计划',desc:'推进粪便堆肥+光伏发电。',choices:[
    {text:'全额投资',effect:{money:-3000,rep:18,edu:12,sci:5},result:'全国首个零废弃动物园！'},
    {text:'分期推进',effect:{money:-800,rep:5,edu:3},result:'稳步推进中'}]},
  {title:'🐾 动物逃逸',desc:'小型动物趁开门溜出来了！',choices:[
    {text:'启动应急预案',effect:{money:-500,allStress:5,sci:2},result:'安全找回，检验了流程'},
    {text:'封锁区域等它回来',effect:{allStress:8},result:'折腾半天',riskBad:{prob:.2,effect:{rep:-10},result:'游客拍到视频，舆论翻车'}}]},
  {title:'🏆 行业评选',desc:'中国动物园协会年度评选提名。',choices:[
    {text:'认真准备材料',effect:{money:-400,rep:15,edu:8,sci:5},result:'荣获最佳动物福利奖！'},
    {text:'顺其自然',effect:{rep:5},result:'获得提名但没拿奖'}]},
  {title:'📱 网红打卡潮',desc:'网红视频爆了，游客涌入。',choices:[
    {text:'限流+增设科普讲解员',effect:{money:-300,visitors:30,edu:10,allStress:5},result:'流量变教育机会'},
    {text:'不限流多卖票',effect:{money:2000,visitors:60,allStress:18,rep:-5},result:'赚了钱动物压力山大'}]},
  {title:'🤝 国际合作',desc:'欧洲动物园邀请物种交换和技术交流。',choices:[
    {text:'积极参与互派学习',effect:{money:-1000,rep:12,sci:12,edu:6},result:'引进先进丰容理念'},
    {text:'线上交流',effect:{sci:4,rep:3},result:'有收获但不如实地深入'}]},
  {title:'❄️ 寒潮来袭',desc:'气温骤降15度！',choices:[
    {text:'全面保暖+应急加热',effect:{money:-600,allMood:3,allStress:-3},result:'温暖安全'},
    {text:'只给最怕冷的加热',effect:{money:-200,allStress:8},result:'部分动物不适'}]},
];
