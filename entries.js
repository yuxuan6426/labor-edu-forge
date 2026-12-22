window.ENTRIES = [
  {
    "id": "ramp",
    "title": "坡缓一些，能少做功吗？",
    "en": "Does a gentler ramp save work?",
    "path": "packages/shared/src/inclinedPlane.ts",
    "anchor": "const pull = weight",
    "tags": [
      "斜面",
      "功",
      "做功",
      "摩擦",
      "力",
      "ramp",
      "friction",
      "inclined-plane"
    ],
    "evidence": [
      "沿坡匀速上拉，重力沿坡分量与动摩擦力之和等于拉力。",
      "At steady speed the pull balances downhill gravity and kinetic friction."
    ],
    "request": [
      "保持箱重 9.8 N、动摩擦系数 0.1 和提升高度 0.50 m。比较 10° 与 20° 两种坡度的拉力、路程与拉力做的功，说明差额去了哪里。",
      "Compare a 10° and 20° ramp for a 9.8 N load with kinetic friction coefficient 0.1 over a 0.50 m rise. Explain the difference in work."
    ],
    "expected": [
      "20° 时约为 4.27 N、1.46 m、6.25 J。较缓的坡需要更长路程，这里摩擦耗功更多。",
      "At 20° expect 4.27 N, 1.46 m and 6.25 J. The gentler slope adds distance and loses more work to friction."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/inclinedPlane.ts#L24",
    "lookup": "node scripts/reuse.mjs show ramp",
    "command": "node scripts/reuse.mjs show ramp"
  },
  {
    "id": "balance",
    "title": "秤杆水平，能读数了吗？",
    "en": "Is a level beam enough?",
    "path": "packages/shared/src/mechanics.ts",
    "anchor": "export function sampleLever",
    "tags": [
      "杆秤",
      "力矩",
      "平衡",
      "称量",
      "lever",
      "torque",
      "lever-weighing"
    ],
    "evidence": [
      "扶平力补偿力矩差，模型按准静态称量。",
      "A hand offsets the missing torque in a quasi-static weighing model."
    ],
    "request": [
      "用 1.2 kg 载荷、0.20 m 力臂与 0.8 kg 秤砣比较砣臂 0.15 m 和 0.30 m 时的读数。",
      "Compare 0.15 and 0.30 m counterweight arms for a 1.2 kg load on a 0.20 m arm and a 0.8 kg counterweight."
    ],
    "expected": [
      "扶平力从 5.88 N 降到 0 N，两侧力矩最终均为 2.352 N·m。",
      "Support falls from 5.88 N to zero when both moments reach 2.352 N·m."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L17",
    "lookup": "node scripts/reuse.mjs show balance",
    "command": "node scripts/reuse.mjs show balance"
  },
  {
    "id": "pulley",
    "title": "绳子要多拉多少？",
    "en": "How much more rope?",
    "path": "packages/shared/src/mechanics.ts",
    "anchor": "export function samplePulley",
    "tags": [
      "滑轮",
      "承重绳",
      "功",
      "提水",
      "movable",
      "pulley",
      "pulley-watering"
    ],
    "evidence": [
      "定滑轮改变方向，一动一定滑轮组有两段承重绳。",
      "A fixed wheel redirects force. In the second rig, two strands share the load."
    ],
    "request": [
      "把 2 kg 水桶升高 0.80 m，比较两种理想绳路的手拉力、拉绳距离和功。",
      "Raise a 2 kg bucket by 0.80 m. Compare effort, distance and work on both ideal rigs."
    ],
    "expected": [
      "定滑轮 19.60 N、0.80 m，滑轮组 9.80 N、1.60 m，均做功 15.68 J。",
      "The fixed rig needs 19.60 N over 0.80 m. The pair needs 9.80 N over 1.60 m. Both require 15.68 J."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L31",
    "lookup": "node scripts/reuse.mjs show pulley",
    "command": "node scripts/reuse.mjs show pulley"
  },
  {
    "id": "class",
    "title": "备一节有对照的课",
    "en": "Plan a two-trial activity",
    "path": "server/src/data/templates.ts",
    "anchor": "const practiceMinutes",
    "tags": [
      "教学设计",
      "课堂",
      "教案",
      "评价",
      "任务单",
      "lesson",
      "rubric",
      "activity"
    ],
    "evidence": [
      "每课保留 5 分钟导入、10 分钟探究和 5 分钟反思。",
      "Each lesson reserves 5 minutes to open, 10 for inquiry and 5 to reflect."
    ],
    "request": [
      "从三份内置案例任选一份，列出课时、控制变量、记录单位和科学理解的评价依据。",
      "Pick a case and report timing, controls, measurement units and the evidence needed for scientific understanding."
    ],
    "expected": [
      "40 分钟课有 20 分钟实践，35 分钟课有 15 分钟实践。引用任务单与量表原文。",
      "Allow 20 minutes of practice in a 40-minute class or 15 in a 35-minute class. Match worksheet fields to rubric criteria."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/data/templates.ts#L28",
    "lookup": "node scripts/reuse.mjs show class",
    "command": "node scripts/reuse.mjs show class"
  },
  {
    "id": "handouts",
    "title": "离线导出四份材料",
    "en": "Export four editable handouts",
    "path": "scripts/export-lesson.mjs",
    "anchor": "const documents = await",
    "tags": [
      "导出",
      "离线",
      "教案",
      "工作台",
      "Word",
      "docx",
      "offline",
      "lesson:export"
    ],
    "evidence": [
      "只装载内置模板和 Word 生成器，目标目录须是新目录。",
      "Only built-in examples and the Word renderer are loaded. A fresh output folder is required."
    ],
    "request": [
      "说明如何在已装好依赖的 GitHub main 副本中导出滑轮课的四份 Word，并验证文档标题与公式。",
      "Describe how to export the pulley lesson in an installed GitHub main checkout and verify titles and equations."
    ],
    "expected": [
      "运行 npm run lesson:export -- pulley-watering exports/pulley 并核对四份 DOCX。请保留已有目录。",
      "Run npm run lesson:export -- pulley-watering exports/pulley and check all four DOCX files. Preserve existing directories."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/export-lesson.mjs#L14",
    "lookup": "node scripts/reuse.mjs show handouts",
    "command": "node scripts/reuse.mjs show handouts"
  },
  {
    "id": "equation",
    "title": "核对 Word 原生公式",
    "en": "Check editable equations",
    "path": "tests/wordMath.test.ts",
    "anchor": "keeps the friction term",
    "tags": [
      "原生公式",
      "公式",
      "OMML",
      "LaTeX",
      "Word",
      "数学",
      "Fs"
    ],
    "evidence": [
      "原始斜面课需把含摩擦的功公式写入 m:oMath。",
      "The built-in ramp lesson writes the work equation with friction into m:oMath."
    ],
    "request": [
      "找出网页与 Word 共用的公式识别和回归测试。说明不支持的写法如何处理。",
      "Trace math recognition from the shared tokenizer to the browser and Word tests. Describe fallback behavior."
    ],
    "expected": [
      "分清原生公式和保留的源文字，核对 Fs=mgh+fs 的两端测试。",
      "Distinguish equation objects from preserved source text and check Fs=mgh+fs in both renderers."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/tests/wordMath.test.ts#L37",
    "lookup": "node scripts/reuse.mjs show equation",
    "command": "node scripts/reuse.mjs show equation"
  },
  {
    "id": "readings",
    "title": "重算课堂读数",
    "en": "Reproduce classroom readings",
    "path": "scripts/lesson-samples.mjs",
    "anchor": "const height = 0.5",
    "tags": [
      "JSON",
      "数据",
      "班级",
      "读数",
      "physics",
      "comparison",
      "重算"
    ],
    "evidence": [
      "三组数据来自共享力学函数和内置参数。斜面统一取 0.50 m 升高量。",
      "Shared mechanics and built-in parameters drive all comparisons. Ramp height is fixed at 0.50 m."
    ],
    "request": [
      "构建共享与服务端模块后，用脚本读出三组数据，核对长度、端点和单位。",
      "After building shared and server modules, inspect row counts, end points and units in the sample script output."
    ],
    "expected": [
      "21、31、41 组，最后一组每行有两种绳路。",
      "Expect 21, 31 and 41 rows. Each pulley row contains both rigs."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/lesson-samples.mjs#L22",
    "lookup": "node scripts/reuse.mjs show readings",
    "command": "node scripts/reuse.mjs show readings"
  },
  {
    "id": "save",
    "title": "断网或冲突后保留编辑",
    "en": "Preserve edits on error",
    "path": "client/src/lib/saveQueue.ts",
    "anchor": "function flush()",
    "tags": [
      "冲突",
      "失败",
      "重试",
      "自动保存",
      "409",
      "save",
      "queue"
    ],
    "evidence": [
      "多个区块串行提交，保存中继续编辑会保留更新版本。",
      "Sections save serially. New edits remain queued while a revision is being saved."
    ],
    "request": [
      "跟踪一个保存中的修改与一次服务端冲突，说明如何保留草稿再恢复。",
      "Trace a mid-save change and a server conflict. Explain how to preserve a draft before recovery."
    ],
    "expected": [
      "区分重试与版本冲突，先保存草稿，核对版本后再合并。",
      "Distinguish retries from version conflicts. Keep a draft and reconcile versions before merging."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/client/src/lib/saveQueue.ts#L10",
    "lookup": "node scripts/reuse.mjs show save",
    "command": "node scripts/reuse.mjs show save"
  },
  {
    "id": "provider",
    "title": "哪些操作会调用模型？",
    "en": "Which actions use Qwen?",
    "path": "server/src/services/qwenProvider.ts",
    "anchor": "export async function generateProjectContent",
    "tags": [
      "Qwen",
      "百炼",
      "费用",
      "本地",
      "模型",
      "隐私",
      "provider",
      "privacy"
    ],
    "evidence": [
      "生成新教案与优化动画会调用服务商，本地案例和导出无需该调用。",
      "New lesson generation and refinement call the provider. Built-in lessons and export run locally."
    ],
    "request": [
      "按功能区分本机与外部服务。只列所需配置名和数据类型，不读取配置文件或私有备课。",
      "Map operations to local or external services using the source only. List fields and data classes without reading local configuration or private lessons."
    ],
    "expected": [
      "说明调用前需要授权与成本核对，使用模拟数据演练。",
      "Identify the need for provider access and cost checks, then use synthetic fixtures to rehearse."
    ],
    "url": "https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/services/qwenProvider.ts#L110",
    "lookup": "node scripts/reuse.mjs show provider",
    "command": "node scripts/reuse.mjs show provider"
  }
];
