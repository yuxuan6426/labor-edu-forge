[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/labor-edu-forge/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Mechanics in the classroom · 20°   /   4.27 N   /   6.25 J">
</picture>

# Labor Edu Forge

A local planning workbench for new teachers and student teachers. Explore a ramp, a balance or a pulley, then adapt the lesson plan, worksheet, rubric and demonstration notes to your class.

[Try the bilingual classroom demo](https://yuxuan6426.github.io/labor-edu-forge/?lang=en) · [Ramp worksheet in Chinese](https://yuxuan6426.github.io/labor-edu-forge/lessons/ramp/worksheet.docx) · [All 93 readings](https://yuxuan6426.github.io/labor-edu-forge/lessons.json) · [Application guide](docs/AGENT_GUIDE.md)

![The ramp lesson with timing, teaching objectives and an animation player](docs/images/lesson-workbench.png)

## Use the workbench

With Node.js 24+ and npm, clone [the GitHub repository](https://github.com/yuxuan6426/labor-edu-forge), open its root and run `npm ci`, then `npm run dev`. Open http://localhost:5173 and choose a built-in example. Use the read-only player to pause and discuss the scene. The workbench UI and Word documents are in Chinese. The interactive web guide has an English mode.

## Make classroom copies without a model

From this checkout after installation, run `npm run lesson:export -- inclined-plane exports/ramp` to create four editable Word files. Substitute `lever-weighing` or `pulley-watering` and a fresh directory. Then run `node scripts/lesson-samples.mjs` for JSON readings. These additions postdate v1.1.1. For a 1 kg load rising 0.50 m, compare the 20° and 10° pulls, distances and work. The default Word materials keep the original case settings.

## Optional generation

New lesson generation and animation refinement send lesson inputs or animation details to the configured Qwen provider and may incur charges. See [server configuration](README.md#连接模型) and [privacy](SECURITY.md). Use anonymous examples and keep keys server-side. Existing project edits and four-file ZIP export are local. Verify the saved state before closing. [Architecture](ARCHITECTURE.md) · [Tests](CONTRIBUTING.md) · [Notices](THIRD_PARTY_NOTICES.md) · [Apache-2.0](LICENSE).

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/labor-edu-forge. Read AGENTS.md, preserve local changes and run `node scripts/reuse.mjs show ramp` at the root. Compare a 10° and 20° ramp for a 9.8 N load with kinetic friction coefficient 0.1 over a 0.50 m rise. Explain the difference in work. Cite the command and source lines. Identify anything unverified. Use built-in examples only. Do not read private lessons or configuration, or call a paid model.

Local lookup requires Node.js 24+ and works offline.

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show ramp
```

At 20° expect 4.27 N, 1.46 m and 6.25 J. The gentler slope adds distance and loses more work to friction. [Inspect source](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/inclinedPlane.ts#L24)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Does a gentler ramp save work?

At steady speed the pull balances downhill gravity and kinetic friction. [`packages/shared/src/inclinedPlane.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/inclinedPlane.ts#L24)

### Is a level beam enough?

A hand offsets the missing torque in a quasi-static weighing model. [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L17)

### How much more rope?

A fixed wheel redirects force. In the second rig, two strands share the load. [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L31)

### Plan a two-trial activity

Each lesson reserves 5 minutes to open, 10 for inquiry and 5 to reflect. [`server/src/data/templates.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/data/templates.ts#L28)

### Export four editable handouts

Only built-in examples and the Word renderer are loaded. A fresh output folder is required. [`scripts/export-lesson.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/export-lesson.mjs#L14)

### Check editable equations

The built-in ramp lesson writes the work equation with friction into m:oMath. [`tests/wordMath.test.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/tests/wordMath.test.ts#L37)

### Reproduce classroom readings

Shared mechanics and built-in parameters drive all comparisons. Ramp height is fixed at 0.50 m. [`scripts/lesson-samples.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/lesson-samples.mjs#L22)

### Preserve edits on error

Sections save serially. New edits remain queued while a revision is being saved. [`client/src/lib/saveQueue.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/client/src/lib/saveQueue.ts#L10)

### Which actions use Qwen?

New lesson generation and refinement call the provider. Built-in lessons and export run locally. [`server/src/services/qwenProvider.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/services/qwenProvider.ts#L110)

The page samples the shared mechanics module with g = 9.8 m/s². The sliders compare conditions. Word files retain the built-in settings.

Classroom readings illustrate a model. Discuss friction, equipment error and local conditions before comparing with measurements. Keep student records and model configuration private.

Labor Edu Forge · Code and built-in lessons use Apache-2.0. Keep license and notice files with redistributions.
