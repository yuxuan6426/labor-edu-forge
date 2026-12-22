# labor-edu-forge · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/labor-edu-forge/) · [JSON](../agent.json)

网页按共享力学模块取样，使用 g = 9.8 m/s²。滑块用来做对照，Word 文档保留原始案例参数。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 24+

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search ramp
node scripts/reuse.mjs show ramp
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## ramp · 坡缓一些，能少做功吗？

保持箱重 9.8 N、动摩擦系数 0.1 和提升高度 0.50 m。比较 10° 与 20° 两种坡度的拉力、路程与拉力做的功，说明差额去了哪里。

```sh
node scripts/reuse.mjs show ramp
```

沿坡匀速上拉，重力沿坡分量与动摩擦力之和等于拉力。 [`packages/shared/src/inclinedPlane.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/inclinedPlane.ts#L24)

20° 时约为 4.27 N、1.46 m、6.25 J。较缓的坡需要更长路程，这里摩擦耗功更多。


## balance · 秤杆水平，能读数了吗？

用 1.2 kg 载荷、0.20 m 力臂与 0.8 kg 秤砣比较砣臂 0.15 m 和 0.30 m 时的读数。

```sh
node scripts/reuse.mjs show balance
```

扶平力补偿力矩差，模型按准静态称量。 [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L17)

扶平力从 5.88 N 降到 0 N，两侧力矩最终均为 2.352 N·m。


## pulley · 绳子要多拉多少？

把 2 kg 水桶升高 0.80 m，比较两种理想绳路的手拉力、拉绳距离和功。

```sh
node scripts/reuse.mjs show pulley
```

定滑轮改变方向，一动一定滑轮组有两段承重绳。 [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L31)

定滑轮 19.60 N、0.80 m，滑轮组 9.80 N、1.60 m，均做功 15.68 J。


## class · 备一节有对照的课

从三份内置案例任选一份，列出课时、控制变量、记录单位和科学理解的评价依据。

```sh
node scripts/reuse.mjs show class
```

每课保留 5 分钟导入、10 分钟探究和 5 分钟反思。 [`server/src/data/templates.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/data/templates.ts#L28)

40 分钟课有 20 分钟实践，35 分钟课有 15 分钟实践。引用任务单与量表原文。


## handouts · 离线导出四份材料

说明如何在已装好依赖的 GitHub main 副本中导出滑轮课的四份 Word，并验证文档标题与公式。

```sh
node scripts/reuse.mjs show handouts
```

只装载内置模板和 Word 生成器，目标目录须是新目录。 [`scripts/export-lesson.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/export-lesson.mjs#L14)

运行 npm run lesson:export -- pulley-watering exports/pulley 并核对四份 DOCX。请保留已有目录。


## equation · 核对 Word 原生公式

找出网页与 Word 共用的公式识别和回归测试。说明不支持的写法如何处理。

```sh
node scripts/reuse.mjs show equation
```

原始斜面课需把含摩擦的功公式写入 m:oMath。 [`tests/wordMath.test.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/tests/wordMath.test.ts#L37)

分清原生公式和保留的源文字，核对 Fs=mgh+fs 的两端测试。


## readings · 重算课堂读数

构建共享与服务端模块后，用脚本读出三组数据，核对长度、端点和单位。

```sh
node scripts/reuse.mjs show readings
```

三组数据来自共享力学函数和内置参数。斜面统一取 0.50 m 升高量。 [`scripts/lesson-samples.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/lesson-samples.mjs#L22)

21、31、41 组，最后一组每行有两种绳路。


## save · 断网或冲突后保留编辑

跟踪一个保存中的修改与一次服务端冲突，说明如何保留草稿再恢复。

```sh
node scripts/reuse.mjs show save
```

多个区块串行提交，保存中继续编辑会保留更新版本。 [`client/src/lib/saveQueue.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/client/src/lib/saveQueue.ts#L10)

区分重试与版本冲突，先保存草稿，核对版本后再合并。


## provider · 哪些操作会调用模型？

按功能区分本机与外部服务。只列所需配置名和数据类型，不读取配置文件或私有备课。

```sh
node scripts/reuse.mjs show provider
```

生成新教案与优化动画会调用服务商，本地案例和导出无需该调用。 [`server/src/services/qwenProvider.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/services/qwenProvider.ts#L110)

说明调用前需要授权与成本核对，使用模拟数据演练。

## 使用范围与维护

仅使用内置案例。不要读取私有备课、配置或调用付费模型。 数值用于教学讨论。实际测量需考虑摩擦、器材误差与现场条件。学生记录和模型配置留在本机。

核对三种力学演示、课堂时间、四份 Word 及原生公式。更新独立 gh-pages 分支时同时替换读数、讲义和索引。

劳育备课工坊 · 源码与内置案例采用 Apache-2.0。再发布时保留许可和声明。
