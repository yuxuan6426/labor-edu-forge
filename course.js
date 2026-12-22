window.COURSE = {
  "title": [
    "从搬一箱器材开始，备好一节劳动课",
    "Plan a lesson around a real task"
  ],
  "kicker": [
    "劳育备课工坊",
    "LABOR EDU FORGE"
  ],
  "lead": [
    "为师范生和新教师准备的本地备课工作台。用斜面搬运、杠杆称量或滑轮提水做对照实验，再把教案、学生任务单、评价量表和演示说明改成适合自己班级的版本。",
    "A local planning workbench for new teachers and student teachers. Explore a ramp, a balance or a pulley, then adapt the lesson plan, worksheet, rubric and demonstration notes to your class."
  ],
  "heading": [
    "把一节课拆开来看",
    "Look inside a lesson"
  ],
  "search": [
    "查一个物理量、讲义或功能。打开对应源码，或复制带条件和核对值的问题给助手。",
    "Search a measurement, handout or feature. Read the source or copy the assumptions and expected checks for your assistant."
  ],
  "placeholder": [
    "试试“力矩”、原生公式或 Qwen",
    "Try torque, OMML or Qwen"
  ],
  "sourceTitle": [
    "这些数字从哪里来？",
    "Where the numbers come from"
  ],
  "source": [
    "网页按共享力学模块取样，使用 g = 9.8 m/s²。滑块用来做对照，Word 文档保留原始案例参数。",
    "The page samples the shared mechanics module with g = 9.8 m/s². The sliders compare conditions. Word files retain the built-in settings."
  ],
  "rights": [
    "劳育备课工坊 · 源码与内置案例采用 Apache-2.0。再发布时保留许可和声明。",
    "Labor Edu Forge · Code and built-in lessons use Apache-2.0. Keep license and notice files with redistributions."
  ],
  "limits": [
    "数值用于教学讨论。实际测量需考虑摩擦、器材误差与现场条件。学生记录和模型配置留在本机。",
    "Classroom readings illustrate a model. Discuss friction, equipment error and local conditions before comparing with measurements. Keep student records and model configuration private."
  ],
  "guard": [
    "仅使用内置案例。不要读取私有备课、配置或调用付费模型。",
    "Use built-in examples only. Do not read private lessons or configuration, or call a paid model."
  ],
  "name": "劳育备课工坊",
  "repo": "https://github.com/yuxuan6426/labor-edu-forge",
  "drill": false,
  "first": "ramp",
  "runtime": "Node.js 24+",
  "docs": [
    "https://github.com/yuxuan6426/labor-edu-forge/blob/main/README.md",
    "https://github.com/yuxuan6426/labor-edu-forge/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/docs/AGENT_GUIDE.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "lessons": [
    {
      "id": "inclined-plane",
      "title": "斜面搬运",
      "minutes": 40,
      "grade": "初中八年级",
      "question": "同样的高度，坡越缓就越省功吗？",
      "materials": "斜面板、测力计与重物箱",
      "activity": "用同一只箱子和同种板面，比较到达同一高度的两种坡度。",
      "evidence": "两次拉力（牛）、路程（米）和拉力做的功（焦）。",
      "standard": "能用两组拉力和路程区分省力与省功。",
      "timetable": [
        {
          "stage": "情境导入",
          "minutes": 5
        },
        {
          "stage": "原理探究",
          "minutes": 10
        },
        {
          "stage": "劳动实践",
          "minutes": 20
        },
        {
          "stage": "评价反思",
          "minutes": 5
        }
      ]
    },
    {
      "id": "lever-weighing",
      "title": "杠杆称量",
      "minutes": 40,
      "grade": "初中八年级",
      "question": "秤杆水平时，一定已经称准了吗？",
      "materials": "简易杆秤、砝码与食材模型",
      "activity": "固定支点、食材和秤砣，比较扶平调砣与自然平衡时的位置。",
      "evidence": "两次力臂（厘米）、扶平状态和秤杆是否水平。",
      "standard": "能区分扶平与平衡，指出手的力矩并核对读数。",
      "timetable": [
        {
          "stage": "情境导入",
          "minutes": 5
        },
        {
          "stage": "原理探究",
          "minutes": 10
        },
        {
          "stage": "劳动实践",
          "minutes": 20
        },
        {
          "stage": "评价反思",
          "minutes": 5
        }
      ]
    },
    {
      "id": "pulley-watering",
      "title": "滑轮提水",
      "minutes": 35,
      "grade": "小学高年级",
      "question": "两段绳托着水桶，手要多拉多少绳？",
      "materials": "滑轮组、水桶、绳索与量杯",
      "activity": "用同一桶水，比较定滑轮和一动一定滑轮组，提升高度相同。",
      "evidence": "两次承重绳段数、提升高度（厘米）和拉绳距离（厘米）。",
      "standard": "能指对承重绳段，并用两次测量说明距离如何改变。",
      "timetable": [
        {
          "stage": "情境导入",
          "minutes": 5
        },
        {
          "stage": "原理探究",
          "minutes": 10
        },
        {
          "stage": "劳动实践",
          "minutes": 15
        },
        {
          "stage": "评价反思",
          "minutes": 5
        }
      ]
    }
  ],
  "slopes": [
    {
      "angleDegrees": 10,
      "height": 0.5,
      "pull": 2.6668637390878813,
      "travel": 2.879385241571817,
      "work": 7.678928091612678,
      "useful": 4.9,
      "loss": 2.778928091612678
    },
    {
      "angleDegrees": 11,
      "height": 0.5,
      "pull": 2.83192279446885,
      "travel": 2.6204215320839244,
      "work": 7.420831467825452,
      "useful": 4.9,
      "loss": 2.520831467825452
    },
    {
      "angleDegrees": 12,
      "height": 0.5,
      "pull": 2.996119218733171,
      "travel": 2.404867172372066,
      "work": 7.205268753644444,
      "useful": 4.9,
      "loss": 2.3052687536444436
    },
    {
      "angleDegrees": 13,
      "height": 0.5,
      "pull": 3.1594029960594074,
      "travel": 2.2227057412929003,
      "work": 7.022423178399236,
      "useful": 4.9,
      "loss": 2.122423178399236
    },
    {
      "angleDegrees": 14,
      "height": 0.5,
      "pull": 3.3217243886272207,
      "travel": 2.0667827472193747,
      "work": 6.865282657432565,
      "useful": 4.9,
      "loss": 1.9652826574325641
    },
    {
      "angleDegrees": 15,
      "height": 0.5,
      "pull": 3.4830339517679905,
      "travel": 1.9318516525781368,
      "work": 6.728704895708751,
      "useful": 4.9,
      "loss": 1.8287048957087504
    },
    {
      "angleDegrees": 16,
      "height": 0.5,
      "pull": 3.6432825490261447,
      "travel": 1.8139776392716502,
      "work": 6.608833077482046,
      "useful": 4.9,
      "loss": 1.7088330774820457
    },
    {
      "angleDegrees": 17,
      "height": 0.5,
      "pull": 3.8024213671265956,
      "travel": 1.7101518099166342,
      "work": 6.50271778305723,
      "useful": 4.9,
      "loss": 1.602717783057229
    },
    {
      "angleDegrees": 18,
      "height": 0.5,
      "pull": 3.9604019308437355,
      "travel": 1.618033988749895,
      "work": 6.408064933215875,
      "useful": 4.9,
      "loss": 1.5080649332158742
    },
    {
      "angleDegrees": 19,
      "height": 0.5,
      "pull": 4.117176117767466,
      "travel": 1.5357767433786214,
      "work": 6.323063330061154,
      "useful": 4.9,
      "loss": 1.4230633300611535
    },
    {
      "angleDegrees": 20,
      "height": 0.5,
      "pull": 4.272696172961744,
      "travel": 1.4619022000815438,
      "work": 6.246263935532767,
      "useful": 4.9,
      "loss": 1.3462639355327652
    },
    {
      "angleDegrees": 21,
      "height": 0.5,
      "pull": 4.4269147235112,
      "travel": 1.395214054812668,
      "work": 6.176493641699962,
      "useful": 4.9,
      "loss": 1.276493641699963
    },
    {
      "angleDegrees": 22,
      "height": 0.5,
      "pull": 4.57978479295139,
      "travel": 1.3347335812770071,
      "work": 6.112792558173985,
      "useful": 4.9,
      "loss": 1.2127925581739851
    },
    {
      "angleDegrees": 23,
      "height": 0.5,
      "pull": 4.731259815578274,
      "travel": 1.2796523326237261,
      "work": 6.054367659253638,
      "useful": 4.9,
      "loss": 1.1543676592536392
    },
    {
      "angleDegrees": 24,
      "height": 0.5,
      "pull": 4.881293650632591,
      "travel": 1.2292966677871193,
      "work": 6.0005580192130665,
      "useful": 4.9,
      "loss": 1.1005580192130662
    },
    {
      "angleDegrees": 25,
      "height": 0.5,
      "pull": 5.029840596354772,
      "travel": 1.1831007915762493,
      "work": 5.9508083910496845,
      "useful": 4.9,
      "loss": 1.050808391049684
    },
    {
      "angleDegrees": 26,
      "height": 0.5,
      "pull": 5.176855403906143,
      "travel": 1.1405860163524297,
      "work": 5.9046488823738565,
      "useful": 4.9,
      "loss": 1.0046488823738553
    },
    {
      "angleDegrees": 27,
      "height": 0.5,
      "pull": 5.322293291152159,
      "travel": 1.1013446322926335,
      "work": 5.861679147697525,
      "useful": 4.9,
      "loss": 0.961679147697524
    },
    {
      "angleDegrees": 28,
      "height": 0.5,
      "pull": 5.4661099563034785,
      "travel": 1.0650272340947562,
      "work": 5.821555968019703,
      "useful": 4.9,
      "loss": 0.9215559680197027
    },
    {
      "angleDegrees": 29,
      "height": 0.5,
      "pull": 5.608261591410711,
      "travel": 1.0313326698136571,
      "work": 5.783983400082998,
      "useful": 4.9,
      "loss": 0.8839834000829978
    },
    {
      "angleDegrees": 30,
      "height": 0.5,
      "pull": 5.74870489570875,
      "travel": 1.0000000000000002,
      "work": 5.748704895708751,
      "useful": 4.9,
      "loss": 0.8487048957087503
    }
  ],
  "arms": [
    {
      "counterArmM": 0.15,
      "handForce": 5.879999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.1760000000000002,
      "balanced": false
    },
    {
      "counterArmM": 0.155,
      "handForce": 5.683999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.2152,
      "balanced": false
    },
    {
      "counterArmM": 0.16,
      "handForce": 5.487999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.2544000000000002,
      "balanced": false
    },
    {
      "counterArmM": 0.165,
      "handForce": 5.291999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.2936,
      "balanced": false
    },
    {
      "counterArmM": 0.16999999999999998,
      "handForce": 5.095999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.3328,
      "balanced": false
    },
    {
      "counterArmM": 0.17500000000000002,
      "handForce": 4.899999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.3720000000000003,
      "balanced": false
    },
    {
      "counterArmM": 0.18,
      "handForce": 4.703999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.4112,
      "balanced": false
    },
    {
      "counterArmM": 0.185,
      "handForce": 4.507999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.4504000000000001,
      "balanced": false
    },
    {
      "counterArmM": 0.18999999999999997,
      "handForce": 4.3119999999999985,
      "loadTorque": 2.352,
      "counterTorque": 1.4896,
      "balanced": false
    },
    {
      "counterArmM": 0.195,
      "handForce": 4.115999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.5288000000000002,
      "balanced": false
    },
    {
      "counterArmM": 0.19999999999999998,
      "handForce": 3.919999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.568,
      "balanced": false
    },
    {
      "counterArmM": 0.205,
      "handForce": 3.7239999999999993,
      "loadTorque": 2.352,
      "counterTorque": 1.6072,
      "balanced": false
    },
    {
      "counterArmM": 0.21,
      "handForce": 3.5279999999999987,
      "loadTorque": 2.352,
      "counterTorque": 1.6464,
      "balanced": false
    },
    {
      "counterArmM": 0.215,
      "handForce": 3.331999999999998,
      "loadTorque": 2.352,
      "counterTorque": 1.6856000000000002,
      "balanced": false
    },
    {
      "counterArmM": 0.22,
      "handForce": 3.135999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.7248,
      "balanced": false
    },
    {
      "counterArmM": 0.22499999999999998,
      "handForce": 2.939999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.764,
      "balanced": false
    },
    {
      "counterArmM": 0.22999999999999998,
      "handForce": 2.7439999999999984,
      "loadTorque": 2.352,
      "counterTorque": 1.8032000000000001,
      "balanced": false
    },
    {
      "counterArmM": 0.235,
      "handForce": 2.547999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.8424,
      "balanced": false
    },
    {
      "counterArmM": 0.24,
      "handForce": 2.3519999999999985,
      "loadTorque": 2.352,
      "counterTorque": 1.8816000000000002,
      "balanced": false
    },
    {
      "counterArmM": 0.245,
      "handForce": 2.155999999999999,
      "loadTorque": 2.352,
      "counterTorque": 1.9208,
      "balanced": false
    },
    {
      "counterArmM": 0.24999999999999997,
      "handForce": 1.9599999999999995,
      "loadTorque": 2.352,
      "counterTorque": 1.96,
      "balanced": false
    },
    {
      "counterArmM": 0.255,
      "handForce": 1.7639999999999978,
      "loadTorque": 2.352,
      "counterTorque": 1.9992000000000003,
      "balanced": false
    },
    {
      "counterArmM": 0.26,
      "handForce": 1.5679999999999983,
      "loadTorque": 2.352,
      "counterTorque": 2.0384,
      "balanced": false
    },
    {
      "counterArmM": 0.26499999999999996,
      "handForce": 1.3719999999999999,
      "loadTorque": 2.352,
      "counterTorque": 2.0776,
      "balanced": false
    },
    {
      "counterArmM": 0.27,
      "handForce": 1.175999999999997,
      "loadTorque": 2.352,
      "counterTorque": 2.1168000000000005,
      "balanced": false
    },
    {
      "counterArmM": 0.275,
      "handForce": 0.9799999999999964,
      "loadTorque": 2.352,
      "counterTorque": 2.1560000000000006,
      "balanced": false
    },
    {
      "counterArmM": 0.27999999999999997,
      "handForce": 0.7840000000000003,
      "loadTorque": 2.352,
      "counterTorque": 2.1952,
      "balanced": false
    },
    {
      "counterArmM": 0.285,
      "handForce": 0.5879999999999996,
      "loadTorque": 2.352,
      "counterTorque": 2.2344,
      "balanced": false
    },
    {
      "counterArmM": 0.29,
      "handForce": 0.391999999999999,
      "loadTorque": 2.352,
      "counterTorque": 2.2736,
      "balanced": false
    },
    {
      "counterArmM": 0.295,
      "handForce": 0.1959999999999984,
      "loadTorque": 2.352,
      "counterTorque": 2.3128,
      "balanced": false
    },
    {
      "counterArmM": 0.3,
      "handForce": 0,
      "loadTorque": 2.352,
      "counterTorque": 2.3520000000000003,
      "balanced": true
    }
  ],
  "buckets": [
    [
      {
        "mode": "fixed",
        "liftedM": 0,
        "pulledM": 0,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 360
        },
        "freeEnd": {
          "x": 516,
          "y": 240
        },
        "wheelAngle": 0,
        "movingAngle": 0,
        "ropePath": "M 444 360 V 170 A 36 36 0 0 1 516 170 V 240"
      },
      {
        "mode": "movable",
        "liftedM": 0,
        "pulledM": 0,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 350,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 380
        },
        "freeEnd": {
          "x": 502,
          "y": 210
        },
        "wheelAngle": 0,
        "movingAngle": 0,
        "ropePath": "M 370 90 V 350 A 30 30 0 0 0 430 350 V 150 A 36 36 0 0 1 502 150 V 210"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.020000000000000004,
        "pulledM": 0.020000000000000004,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 357.6
        },
        "freeEnd": {
          "x": 516,
          "y": 242.4
        },
        "wheelAngle": 3.819718634205489,
        "movingAngle": 0,
        "ropePath": "M 444 357.6 V 170 A 36 36 0 0 1 516 170 V 242.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.020000000000000004,
        "pulledM": 0.04000000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 347.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 377.6
        },
        "freeEnd": {
          "x": 502,
          "y": 214.8
        },
        "wheelAngle": 7.639437268410978,
        "movingAngle": -4.583662361046587,
        "ropePath": "M 370 90 V 347.6 A 30 30 0 0 0 430 347.6 V 150 A 36 36 0 0 1 502 150 V 214.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.04000000000000001,
        "pulledM": 0.04000000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 355.2
        },
        "freeEnd": {
          "x": 516,
          "y": 244.8
        },
        "wheelAngle": 7.639437268410978,
        "movingAngle": 0,
        "ropePath": "M 444 355.2 V 170 A 36 36 0 0 1 516 170 V 244.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.04000000000000001,
        "pulledM": 0.08000000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 345.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 375.2
        },
        "freeEnd": {
          "x": 502,
          "y": 219.6
        },
        "wheelAngle": 15.278874536821956,
        "movingAngle": -9.167324722093174,
        "ropePath": "M 370 90 V 345.2 A 30 30 0 0 0 430 345.2 V 150 A 36 36 0 0 1 502 150 V 219.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.06,
        "pulledM": 0.06,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 352.8
        },
        "freeEnd": {
          "x": 516,
          "y": 247.2
        },
        "wheelAngle": 11.459155902616464,
        "movingAngle": 0,
        "ropePath": "M 444 352.8 V 170 A 36 36 0 0 1 516 170 V 247.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.06,
        "pulledM": 0.12,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 342.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 372.8
        },
        "freeEnd": {
          "x": 502,
          "y": 224.4
        },
        "wheelAngle": 22.91831180523293,
        "movingAngle": -13.750987083139757,
        "ropePath": "M 370 90 V 342.8 A 30 30 0 0 0 430 342.8 V 150 A 36 36 0 0 1 502 150 V 224.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.08000000000000002,
        "pulledM": 0.08000000000000002,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 350.4
        },
        "freeEnd": {
          "x": 516,
          "y": 249.6
        },
        "wheelAngle": 15.278874536821956,
        "movingAngle": 0,
        "ropePath": "M 444 350.4 V 170 A 36 36 0 0 1 516 170 V 249.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.08000000000000002,
        "pulledM": 0.16000000000000003,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 340.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 370.4
        },
        "freeEnd": {
          "x": 502,
          "y": 229.2
        },
        "wheelAngle": 30.55774907364391,
        "movingAngle": -18.334649444186347,
        "ropePath": "M 370 90 V 340.4 A 30 30 0 0 0 430 340.4 V 150 A 36 36 0 0 1 502 150 V 229.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.1,
        "pulledM": 0.1,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 348
        },
        "freeEnd": {
          "x": 516,
          "y": 252
        },
        "wheelAngle": 19.098593171027442,
        "movingAngle": 0,
        "ropePath": "M 444 348 V 170 A 36 36 0 0 1 516 170 V 252"
      },
      {
        "mode": "movable",
        "liftedM": 0.1,
        "pulledM": 0.2,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 338,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 368
        },
        "freeEnd": {
          "x": 502,
          "y": 234
        },
        "wheelAngle": 38.197186342054884,
        "movingAngle": -22.91831180523293,
        "ropePath": "M 370 90 V 338 A 30 30 0 0 0 430 338 V 150 A 36 36 0 0 1 502 150 V 234"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.12,
        "pulledM": 0.12,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 345.6
        },
        "freeEnd": {
          "x": 516,
          "y": 254.4
        },
        "wheelAngle": 22.91831180523293,
        "movingAngle": 0,
        "ropePath": "M 444 345.6 V 170 A 36 36 0 0 1 516 170 V 254.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.12,
        "pulledM": 0.24,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 335.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 365.6
        },
        "freeEnd": {
          "x": 502,
          "y": 238.8
        },
        "wheelAngle": 45.83662361046586,
        "movingAngle": -27.501974166279513,
        "ropePath": "M 370 90 V 335.6 A 30 30 0 0 0 430 335.6 V 150 A 36 36 0 0 1 502 150 V 238.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.13999999999999999,
        "pulledM": 0.13999999999999999,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 343.2
        },
        "freeEnd": {
          "x": 516,
          "y": 256.8
        },
        "wheelAngle": 26.73803043943841,
        "movingAngle": 0,
        "ropePath": "M 444 343.2 V 170 A 36 36 0 0 1 516 170 V 256.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.13999999999999999,
        "pulledM": 0.27999999999999997,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 333.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 363.2
        },
        "freeEnd": {
          "x": 502,
          "y": 243.6
        },
        "wheelAngle": 53.47606087887682,
        "movingAngle": -32.085636527326095,
        "ropePath": "M 370 90 V 333.2 A 30 30 0 0 0 430 333.2 V 150 A 36 36 0 0 1 502 150 V 243.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.16000000000000003,
        "pulledM": 0.16000000000000003,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 340.8
        },
        "freeEnd": {
          "x": 516,
          "y": 259.2
        },
        "wheelAngle": 30.55774907364391,
        "movingAngle": 0,
        "ropePath": "M 444 340.8 V 170 A 36 36 0 0 1 516 170 V 259.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.16000000000000003,
        "pulledM": 0.32000000000000006,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 330.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 360.8
        },
        "freeEnd": {
          "x": 502,
          "y": 248.4
        },
        "wheelAngle": 61.11549814728782,
        "movingAngle": -36.669298888372694,
        "ropePath": "M 370 90 V 330.8 A 30 30 0 0 0 430 330.8 V 150 A 36 36 0 0 1 502 150 V 248.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.18000000000000002,
        "pulledM": 0.18000000000000002,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 338.4
        },
        "freeEnd": {
          "x": 516,
          "y": 261.6
        },
        "wheelAngle": 34.3774677078494,
        "movingAngle": 0,
        "ropePath": "M 444 338.4 V 170 A 36 36 0 0 1 516 170 V 261.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.18000000000000002,
        "pulledM": 0.36000000000000004,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 328.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 358.4
        },
        "freeEnd": {
          "x": 502,
          "y": 253.2
        },
        "wheelAngle": 68.7549354156988,
        "movingAngle": -41.25296124941928,
        "ropePath": "M 370 90 V 328.4 A 30 30 0 0 0 430 328.4 V 150 A 36 36 0 0 1 502 150 V 253.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.2,
        "pulledM": 0.2,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 336
        },
        "freeEnd": {
          "x": 516,
          "y": 264
        },
        "wheelAngle": 38.197186342054884,
        "movingAngle": 0,
        "ropePath": "M 444 336 V 170 A 36 36 0 0 1 516 170 V 264"
      },
      {
        "mode": "movable",
        "liftedM": 0.2,
        "pulledM": 0.4,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 326,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 356
        },
        "freeEnd": {
          "x": 502,
          "y": 258
        },
        "wheelAngle": 76.39437268410977,
        "movingAngle": -45.83662361046586,
        "ropePath": "M 370 90 V 326 A 30 30 0 0 0 430 326 V 150 A 36 36 0 0 1 502 150 V 258"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.22000000000000003,
        "pulledM": 0.22000000000000003,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 333.6
        },
        "freeEnd": {
          "x": 516,
          "y": 266.4
        },
        "wheelAngle": 42.01690497626037,
        "movingAngle": 0,
        "ropePath": "M 444 333.6 V 170 A 36 36 0 0 1 516 170 V 266.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.22000000000000003,
        "pulledM": 0.44000000000000006,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 323.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 353.6
        },
        "freeEnd": {
          "x": 502,
          "y": 262.8
        },
        "wheelAngle": 84.03380995252074,
        "movingAngle": -50.420285971512456,
        "ropePath": "M 370 90 V 323.6 A 30 30 0 0 0 430 323.6 V 150 A 36 36 0 0 1 502 150 V 262.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.24,
        "pulledM": 0.24,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 331.2
        },
        "freeEnd": {
          "x": 516,
          "y": 268.8
        },
        "wheelAngle": 45.83662361046586,
        "movingAngle": 0,
        "ropePath": "M 444 331.2 V 170 A 36 36 0 0 1 516 170 V 268.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.24,
        "pulledM": 0.48,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 321.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 351.2
        },
        "freeEnd": {
          "x": 502,
          "y": 267.6
        },
        "wheelAngle": 91.67324722093171,
        "movingAngle": -55.00394833255903,
        "ropePath": "M 370 90 V 321.2 A 30 30 0 0 0 430 321.2 V 150 A 36 36 0 0 1 502 150 V 267.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.26,
        "pulledM": 0.26,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 328.8
        },
        "freeEnd": {
          "x": 516,
          "y": 271.2
        },
        "wheelAngle": 49.65634224467134,
        "movingAngle": 0,
        "ropePath": "M 444 328.8 V 170 A 36 36 0 0 1 516 170 V 271.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.26,
        "pulledM": 0.52,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 318.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 348.8
        },
        "freeEnd": {
          "x": 502,
          "y": 272.4
        },
        "wheelAngle": 99.31268448934269,
        "movingAngle": -59.58761069360562,
        "ropePath": "M 370 90 V 318.8 A 30 30 0 0 0 430 318.8 V 150 A 36 36 0 0 1 502 150 V 272.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.27999999999999997,
        "pulledM": 0.27999999999999997,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 326.4
        },
        "freeEnd": {
          "x": 516,
          "y": 273.6
        },
        "wheelAngle": 53.47606087887682,
        "movingAngle": 0,
        "ropePath": "M 444 326.4 V 170 A 36 36 0 0 1 516 170 V 273.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.27999999999999997,
        "pulledM": 0.5599999999999999,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 316.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 346.4
        },
        "freeEnd": {
          "x": 502,
          "y": 277.2
        },
        "wheelAngle": 106.95212175775364,
        "movingAngle": -64.17127305465219,
        "ropePath": "M 370 90 V 316.4 A 30 30 0 0 0 430 316.4 V 150 A 36 36 0 0 1 502 150 V 277.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.30000000000000004,
        "pulledM": 0.30000000000000004,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 324
        },
        "freeEnd": {
          "x": 516,
          "y": 276
        },
        "wheelAngle": 57.29577951308233,
        "movingAngle": 0,
        "ropePath": "M 444 324 V 170 A 36 36 0 0 1 516 170 V 276"
      },
      {
        "mode": "movable",
        "liftedM": 0.30000000000000004,
        "pulledM": 0.6000000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 314,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 344
        },
        "freeEnd": {
          "x": 502,
          "y": 282
        },
        "wheelAngle": 114.59155902616466,
        "movingAngle": -68.7549354156988,
        "ropePath": "M 370 90 V 314 A 30 30 0 0 0 430 314 V 150 A 36 36 0 0 1 502 150 V 282"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.32000000000000006,
        "pulledM": 0.32000000000000006,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 321.6
        },
        "freeEnd": {
          "x": 516,
          "y": 278.4
        },
        "wheelAngle": 61.11549814728782,
        "movingAngle": 0,
        "ropePath": "M 444 321.6 V 170 A 36 36 0 0 1 516 170 V 278.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.32000000000000006,
        "pulledM": 0.6400000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 311.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 341.6
        },
        "freeEnd": {
          "x": 502,
          "y": 286.8
        },
        "wheelAngle": 122.23099629457565,
        "movingAngle": -73.33859777674539,
        "ropePath": "M 370 90 V 311.6 A 30 30 0 0 0 430 311.6 V 150 A 36 36 0 0 1 502 150 V 286.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.34,
        "pulledM": 0.34,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 319.2
        },
        "freeEnd": {
          "x": 516,
          "y": 280.8
        },
        "wheelAngle": 64.93521678149331,
        "movingAngle": 0,
        "ropePath": "M 444 319.2 V 170 A 36 36 0 0 1 516 170 V 280.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.34,
        "pulledM": 0.68,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 309.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 339.2
        },
        "freeEnd": {
          "x": 502,
          "y": 291.6
        },
        "wheelAngle": 129.87043356298662,
        "movingAngle": -77.92226013779197,
        "ropePath": "M 370 90 V 309.2 A 30 30 0 0 0 430 309.2 V 150 A 36 36 0 0 1 502 150 V 291.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.36000000000000004,
        "pulledM": 0.36000000000000004,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 316.8
        },
        "freeEnd": {
          "x": 516,
          "y": 283.2
        },
        "wheelAngle": 68.7549354156988,
        "movingAngle": 0,
        "ropePath": "M 444 316.8 V 170 A 36 36 0 0 1 516 170 V 283.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.36000000000000004,
        "pulledM": 0.7200000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 306.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 336.8
        },
        "freeEnd": {
          "x": 502,
          "y": 296.4
        },
        "wheelAngle": 137.5098708313976,
        "movingAngle": -82.50592249883856,
        "ropePath": "M 370 90 V 306.8 A 30 30 0 0 0 430 306.8 V 150 A 36 36 0 0 1 502 150 V 296.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.38,
        "pulledM": 0.38,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 314.4
        },
        "freeEnd": {
          "x": 516,
          "y": 285.6
        },
        "wheelAngle": 72.57465404990428,
        "movingAngle": 0,
        "ropePath": "M 444 314.4 V 170 A 36 36 0 0 1 516 170 V 285.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.38,
        "pulledM": 0.76,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 304.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 334.4
        },
        "freeEnd": {
          "x": 502,
          "y": 301.2
        },
        "wheelAngle": 145.14930809980856,
        "movingAngle": -87.08958485988514,
        "ropePath": "M 370 90 V 304.4 A 30 30 0 0 0 430 304.4 V 150 A 36 36 0 0 1 502 150 V 301.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.4,
        "pulledM": 0.4,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 312
        },
        "freeEnd": {
          "x": 516,
          "y": 288
        },
        "wheelAngle": 76.39437268410977,
        "movingAngle": 0,
        "ropePath": "M 444 312 V 170 A 36 36 0 0 1 516 170 V 288"
      },
      {
        "mode": "movable",
        "liftedM": 0.4,
        "pulledM": 0.8,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 302,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 332
        },
        "freeEnd": {
          "x": 502,
          "y": 306
        },
        "wheelAngle": 152.78874536821954,
        "movingAngle": -91.67324722093171,
        "ropePath": "M 370 90 V 302 A 30 30 0 0 0 430 302 V 150 A 36 36 0 0 1 502 150 V 306"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.42000000000000004,
        "pulledM": 0.42000000000000004,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 309.6
        },
        "freeEnd": {
          "x": 516,
          "y": 290.4
        },
        "wheelAngle": 80.21409131831525,
        "movingAngle": 0,
        "ropePath": "M 444 309.6 V 170 A 36 36 0 0 1 516 170 V 290.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.42000000000000004,
        "pulledM": 0.8400000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 299.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 329.6
        },
        "freeEnd": {
          "x": 502,
          "y": 310.8
        },
        "wheelAngle": 160.4281826366305,
        "movingAngle": -96.25690958197832,
        "ropePath": "M 370 90 V 299.6 A 30 30 0 0 0 430 299.6 V 150 A 36 36 0 0 1 502 150 V 310.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.44000000000000006,
        "pulledM": 0.44000000000000006,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 307.2
        },
        "freeEnd": {
          "x": 516,
          "y": 292.8
        },
        "wheelAngle": 84.03380995252074,
        "movingAngle": 0,
        "ropePath": "M 444 307.2 V 170 A 36 36 0 0 1 516 170 V 292.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.44000000000000006,
        "pulledM": 0.8800000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 297.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 327.2
        },
        "freeEnd": {
          "x": 502,
          "y": 315.6
        },
        "wheelAngle": 168.06761990504148,
        "movingAngle": -100.84057194302491,
        "ropePath": "M 370 90 V 297.2 A 30 30 0 0 0 430 297.2 V 150 A 36 36 0 0 1 502 150 V 315.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.45999999999999996,
        "pulledM": 0.45999999999999996,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 304.8
        },
        "freeEnd": {
          "x": 516,
          "y": 295.2
        },
        "wheelAngle": 87.85352858672623,
        "movingAngle": 0,
        "ropePath": "M 444 304.8 V 170 A 36 36 0 0 1 516 170 V 295.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.45999999999999996,
        "pulledM": 0.9199999999999999,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 294.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 324.8
        },
        "freeEnd": {
          "x": 502,
          "y": 320.4
        },
        "wheelAngle": 175.70705717345245,
        "movingAngle": -105.42423430407148,
        "ropePath": "M 370 90 V 294.8 A 30 30 0 0 0 430 294.8 V 150 A 36 36 0 0 1 502 150 V 320.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.48,
        "pulledM": 0.48,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 302.4
        },
        "freeEnd": {
          "x": 516,
          "y": 297.6
        },
        "wheelAngle": 91.67324722093171,
        "movingAngle": 0,
        "ropePath": "M 444 302.4 V 170 A 36 36 0 0 1 516 170 V 297.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.48,
        "pulledM": 0.96,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 292.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 322.4
        },
        "freeEnd": {
          "x": 502,
          "y": 325.2
        },
        "wheelAngle": 183.34649444186343,
        "movingAngle": -110.00789666511805,
        "ropePath": "M 370 90 V 292.4 A 30 30 0 0 0 430 292.4 V 150 A 36 36 0 0 1 502 150 V 325.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.5,
        "pulledM": 0.5,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 300
        },
        "freeEnd": {
          "x": 516,
          "y": 300
        },
        "wheelAngle": 95.4929658551372,
        "movingAngle": 0,
        "ropePath": "M 444 300 V 170 A 36 36 0 0 1 516 170 V 300"
      },
      {
        "mode": "movable",
        "liftedM": 0.5,
        "pulledM": 1,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 290,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 320
        },
        "freeEnd": {
          "x": 502,
          "y": 330
        },
        "wheelAngle": 190.9859317102744,
        "movingAngle": -114.59155902616465,
        "ropePath": "M 370 90 V 290 A 30 30 0 0 0 430 290 V 150 A 36 36 0 0 1 502 150 V 330"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.52,
        "pulledM": 0.52,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 297.6
        },
        "freeEnd": {
          "x": 516,
          "y": 302.4
        },
        "wheelAngle": 99.31268448934269,
        "movingAngle": 0,
        "ropePath": "M 444 297.6 V 170 A 36 36 0 0 1 516 170 V 302.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.52,
        "pulledM": 1.04,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 287.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 317.6
        },
        "freeEnd": {
          "x": 502,
          "y": 334.8
        },
        "wheelAngle": 198.62536897868537,
        "movingAngle": -119.17522138721124,
        "ropePath": "M 370 90 V 287.6 A 30 30 0 0 0 430 287.6 V 150 A 36 36 0 0 1 502 150 V 334.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.54,
        "pulledM": 0.54,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 295.2
        },
        "freeEnd": {
          "x": 516,
          "y": 304.8
        },
        "wheelAngle": 103.1324031235482,
        "movingAngle": 0,
        "ropePath": "M 444 295.2 V 170 A 36 36 0 0 1 516 170 V 304.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.54,
        "pulledM": 1.08,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 285.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 315.2
        },
        "freeEnd": {
          "x": 502,
          "y": 339.6
        },
        "wheelAngle": 206.2648062470964,
        "movingAngle": -123.75888374825786,
        "ropePath": "M 370 90 V 285.2 A 30 30 0 0 0 430 285.2 V 150 A 36 36 0 0 1 502 150 V 339.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.5599999999999999,
        "pulledM": 0.5599999999999999,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 292.8
        },
        "freeEnd": {
          "x": 516,
          "y": 307.2
        },
        "wheelAngle": 106.95212175775364,
        "movingAngle": 0,
        "ropePath": "M 444 292.8 V 170 A 36 36 0 0 1 516 170 V 307.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.5599999999999999,
        "pulledM": 1.1199999999999999,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 282.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 312.8
        },
        "freeEnd": {
          "x": 502,
          "y": 344.4
        },
        "wheelAngle": 213.9042435155073,
        "movingAngle": -128.34254610930438,
        "ropePath": "M 370 90 V 282.8 A 30 30 0 0 0 430 282.8 V 150 A 36 36 0 0 1 502 150 V 344.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.58,
        "pulledM": 0.58,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 290.4
        },
        "freeEnd": {
          "x": 516,
          "y": 309.6
        },
        "wheelAngle": 110.77184039195915,
        "movingAngle": 0,
        "ropePath": "M 444 290.4 V 170 A 36 36 0 0 1 516 170 V 309.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.58,
        "pulledM": 1.16,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 280.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 310.4
        },
        "freeEnd": {
          "x": 502,
          "y": 349.2
        },
        "wheelAngle": 221.5436807839183,
        "movingAngle": -132.92620847035099,
        "ropePath": "M 370 90 V 280.4 A 30 30 0 0 0 430 280.4 V 150 A 36 36 0 0 1 502 150 V 349.2"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.6000000000000001,
        "pulledM": 0.6000000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 288
        },
        "freeEnd": {
          "x": 516,
          "y": 312
        },
        "wheelAngle": 114.59155902616466,
        "movingAngle": 0,
        "ropePath": "M 444 288 V 170 A 36 36 0 0 1 516 170 V 312"
      },
      {
        "mode": "movable",
        "liftedM": 0.6000000000000001,
        "pulledM": 1.2000000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 278,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 308
        },
        "freeEnd": {
          "x": 502,
          "y": 354
        },
        "wheelAngle": 229.18311805232932,
        "movingAngle": -137.5098708313976,
        "ropePath": "M 370 90 V 278 A 30 30 0 0 0 430 278 V 150 A 36 36 0 0 1 502 150 V 354"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.6200000000000001,
        "pulledM": 0.6200000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 285.6
        },
        "freeEnd": {
          "x": 516,
          "y": 314.4
        },
        "wheelAngle": 118.41127766037015,
        "movingAngle": 0,
        "ropePath": "M 444 285.6 V 170 A 36 36 0 0 1 516 170 V 314.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.6200000000000001,
        "pulledM": 1.2400000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 275.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 305.6
        },
        "freeEnd": {
          "x": 502,
          "y": 358.8
        },
        "wheelAngle": 236.8225553207403,
        "movingAngle": -142.09353319244414,
        "ropePath": "M 370 90 V 275.6 A 30 30 0 0 0 430 275.6 V 150 A 36 36 0 0 1 502 150 V 358.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.6400000000000001,
        "pulledM": 0.6400000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 283.2
        },
        "freeEnd": {
          "x": 516,
          "y": 316.8
        },
        "wheelAngle": 122.23099629457565,
        "movingAngle": 0,
        "ropePath": "M 444 283.2 V 170 A 36 36 0 0 1 516 170 V 316.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.6400000000000001,
        "pulledM": 1.2800000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 273.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 303.2
        },
        "freeEnd": {
          "x": 502,
          "y": 363.6
        },
        "wheelAngle": 244.4619925891513,
        "movingAngle": -146.67719555349078,
        "ropePath": "M 370 90 V 273.2 A 30 30 0 0 0 430 273.2 V 150 A 36 36 0 0 1 502 150 V 363.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.66,
        "pulledM": 0.66,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 280.8
        },
        "freeEnd": {
          "x": 516,
          "y": 319.2
        },
        "wheelAngle": 126.05071492878113,
        "movingAngle": 0,
        "ropePath": "M 444 280.8 V 170 A 36 36 0 0 1 516 170 V 319.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.66,
        "pulledM": 1.32,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 270.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 300.8
        },
        "freeEnd": {
          "x": 502,
          "y": 368.4
        },
        "wheelAngle": 252.10142985756227,
        "movingAngle": -151.26085791453735,
        "ropePath": "M 370 90 V 270.8 A 30 30 0 0 0 430 270.8 V 150 A 36 36 0 0 1 502 150 V 368.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.68,
        "pulledM": 0.68,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 278.4
        },
        "freeEnd": {
          "x": 516,
          "y": 321.6
        },
        "wheelAngle": 129.87043356298662,
        "movingAngle": 0,
        "ropePath": "M 444 278.4 V 170 A 36 36 0 0 1 516 170 V 321.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.68,
        "pulledM": 1.36,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 268.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 298.4
        },
        "freeEnd": {
          "x": 502,
          "y": 373.20000000000005
        },
        "wheelAngle": 259.74086712597324,
        "movingAngle": -155.84452027558393,
        "ropePath": "M 370 90 V 268.4 A 30 30 0 0 0 430 268.4 V 150 A 36 36 0 0 1 502 150 V 373.20000000000005"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.7000000000000001,
        "pulledM": 0.7000000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 276
        },
        "freeEnd": {
          "x": 516,
          "y": 324
        },
        "wheelAngle": 133.69015219719213,
        "movingAngle": 0,
        "ropePath": "M 444 276 V 170 A 36 36 0 0 1 516 170 V 324"
      },
      {
        "mode": "movable",
        "liftedM": 0.7000000000000001,
        "pulledM": 1.4000000000000001,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 266,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 296
        },
        "freeEnd": {
          "x": 502,
          "y": 378
        },
        "wheelAngle": 267.38030439438427,
        "movingAngle": -160.4281826366305,
        "ropePath": "M 370 90 V 266 A 30 30 0 0 0 430 266 V 150 A 36 36 0 0 1 502 150 V 378"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.7200000000000001,
        "pulledM": 0.7200000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 273.6
        },
        "freeEnd": {
          "x": 516,
          "y": 326.4
        },
        "wheelAngle": 137.5098708313976,
        "movingAngle": 0,
        "ropePath": "M 444 273.6 V 170 A 36 36 0 0 1 516 170 V 326.4"
      },
      {
        "mode": "movable",
        "liftedM": 0.7200000000000001,
        "pulledM": 1.4400000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 263.6,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 293.6
        },
        "freeEnd": {
          "x": 502,
          "y": 382.8
        },
        "wheelAngle": 275.0197416627952,
        "movingAngle": -165.01184499767712,
        "ropePath": "M 370 90 V 263.6 A 30 30 0 0 0 430 263.6 V 150 A 36 36 0 0 1 502 150 V 382.8"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.7400000000000001,
        "pulledM": 0.7400000000000001,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 271.2
        },
        "freeEnd": {
          "x": 516,
          "y": 328.8
        },
        "wheelAngle": 141.32958946560305,
        "movingAngle": 0,
        "ropePath": "M 444 271.2 V 170 A 36 36 0 0 1 516 170 V 328.8"
      },
      {
        "mode": "movable",
        "liftedM": 0.7400000000000001,
        "pulledM": 1.4800000000000002,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 261.2,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 291.2
        },
        "freeEnd": {
          "x": 502,
          "y": 387.6
        },
        "wheelAngle": 282.6591789312061,
        "movingAngle": -169.5955073587237,
        "ropePath": "M 370 90 V 261.2 A 30 30 0 0 0 430 261.2 V 150 A 36 36 0 0 1 502 150 V 387.6"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.76,
        "pulledM": 0.76,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 268.8
        },
        "freeEnd": {
          "x": 516,
          "y": 331.2
        },
        "wheelAngle": 145.14930809980856,
        "movingAngle": 0,
        "ropePath": "M 444 268.8 V 170 A 36 36 0 0 1 516 170 V 331.2"
      },
      {
        "mode": "movable",
        "liftedM": 0.76,
        "pulledM": 1.52,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 258.8,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 288.8
        },
        "freeEnd": {
          "x": 502,
          "y": 392.4
        },
        "wheelAngle": 290.29861619961713,
        "movingAngle": -174.17916971977027,
        "ropePath": "M 370 90 V 258.8 A 30 30 0 0 0 430 258.8 V 150 A 36 36 0 0 1 502 150 V 392.4"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.78,
        "pulledM": 0.78,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 266.4
        },
        "freeEnd": {
          "x": 516,
          "y": 333.6
        },
        "wheelAngle": 148.96902673401405,
        "movingAngle": 0,
        "ropePath": "M 444 266.4 V 170 A 36 36 0 0 1 516 170 V 333.6"
      },
      {
        "mode": "movable",
        "liftedM": 0.78,
        "pulledM": 1.56,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 256.4,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 286.4
        },
        "freeEnd": {
          "x": 502,
          "y": 397.20000000000005
        },
        "wheelAngle": 297.9380534680281,
        "movingAngle": -178.76283208081685,
        "ropePath": "M 370 90 V 256.4 A 30 30 0 0 0 430 256.4 V 150 A 36 36 0 0 1 502 150 V 397.20000000000005"
      }
    ],
    [
      {
        "mode": "fixed",
        "liftedM": 0.8,
        "pulledM": 0.8,
        "tension": 19.6,
        "wheel": {
          "x": 480,
          "y": 170,
          "r": 36
        },
        "hook": {
          "x": 444,
          "y": 264
        },
        "freeEnd": {
          "x": 516,
          "y": 336
        },
        "wheelAngle": 152.78874536821954,
        "movingAngle": 0,
        "ropePath": "M 444 264 V 170 A 36 36 0 0 1 516 170 V 336"
      },
      {
        "mode": "movable",
        "liftedM": 0.8,
        "pulledM": 1.6,
        "tension": 9.8,
        "wheel": {
          "x": 466,
          "y": 150,
          "r": 36
        },
        "movingWheel": {
          "x": 400,
          "y": 254,
          "r": 30
        },
        "hook": {
          "x": 400,
          "y": 284
        },
        "freeEnd": {
          "x": 502,
          "y": 402
        },
        "wheelAngle": 305.5774907364391,
        "movingAngle": -183.34649444186343,
        "ropePath": "M 370 90 V 254 A 30 30 0 0 0 430 254 V 150 A 36 36 0 0 1 502 150 V 402"
      }
    ]
  ]
};
