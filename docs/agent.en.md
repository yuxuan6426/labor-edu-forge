# labor-edu-forge · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/labor-edu-forge/?lang=en) · [JSON](../agent.json)

The page samples the shared mechanics module with g = 9.8 m/s². The sliders compare conditions. Word files retain the built-in settings.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 24+

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search ramp
node scripts/reuse.mjs show ramp
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## ramp · Does a gentler ramp save work?

Compare a 10° and 20° ramp for a 9.8 N load with kinetic friction coefficient 0.1 over a 0.50 m rise. Explain the difference in work.

```sh
node scripts/reuse.mjs show ramp
```

At steady speed the pull balances downhill gravity and kinetic friction. [`packages/shared/src/inclinedPlane.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/inclinedPlane.ts#L24)

At 20° expect 4.27 N, 1.46 m and 6.25 J. The gentler slope adds distance and loses more work to friction.


## balance · Is a level beam enough?

Compare 0.15 and 0.30 m counterweight arms for a 1.2 kg load on a 0.20 m arm and a 0.8 kg counterweight.

```sh
node scripts/reuse.mjs show balance
```

A hand offsets the missing torque in a quasi-static weighing model. [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L17)

Support falls from 5.88 N to zero when both moments reach 2.352 N·m.


## pulley · How much more rope?

Raise a 2 kg bucket by 0.80 m. Compare effort, distance and work on both ideal rigs.

```sh
node scripts/reuse.mjs show pulley
```

A fixed wheel redirects force. In the second rig, two strands share the load. [`packages/shared/src/mechanics.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/packages/shared/src/mechanics.ts#L31)

The fixed rig needs 19.60 N over 0.80 m. The pair needs 9.80 N over 1.60 m. Both require 15.68 J.


## class · Plan a two-trial activity

Pick a case and report timing, controls, measurement units and the evidence needed for scientific understanding.

```sh
node scripts/reuse.mjs show class
```

Each lesson reserves 5 minutes to open, 10 for inquiry and 5 to reflect. [`server/src/data/templates.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/data/templates.ts#L28)

Allow 20 minutes of practice in a 40-minute class or 15 in a 35-minute class. Match worksheet fields to rubric criteria.


## handouts · Export four editable handouts

Describe how to export the pulley lesson in an installed GitHub main checkout and verify titles and equations.

```sh
node scripts/reuse.mjs show handouts
```

Only built-in examples and the Word renderer are loaded. A fresh output folder is required. [`scripts/export-lesson.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/export-lesson.mjs#L14)

Run npm run lesson:export -- pulley-watering exports/pulley and check all four DOCX files. Preserve existing directories.


## equation · Check editable equations

Trace math recognition from the shared tokenizer to the browser and Word tests. Describe fallback behavior.

```sh
node scripts/reuse.mjs show equation
```

The built-in ramp lesson writes the work equation with friction into m:oMath. [`tests/wordMath.test.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/tests/wordMath.test.ts#L37)

Distinguish equation objects from preserved source text and check Fs=mgh+fs in both renderers.


## readings · Reproduce classroom readings

After building shared and server modules, inspect row counts, end points and units in the sample script output.

```sh
node scripts/reuse.mjs show readings
```

Shared mechanics and built-in parameters drive all comparisons. Ramp height is fixed at 0.50 m. [`scripts/lesson-samples.mjs`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/scripts/lesson-samples.mjs#L22)

Expect 21, 31 and 41 rows. Each pulley row contains both rigs.


## save · Preserve edits on error

Trace a mid-save change and a server conflict. Explain how to preserve a draft before recovery.

```sh
node scripts/reuse.mjs show save
```

Sections save serially. New edits remain queued while a revision is being saved. [`client/src/lib/saveQueue.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/client/src/lib/saveQueue.ts#L10)

Distinguish retries from version conflicts. Keep a draft and reconcile versions before merging.


## provider · Which actions use Qwen?

Map operations to local or external services using the source only. List fields and data classes without reading local configuration or private lessons.

```sh
node scripts/reuse.mjs show provider
```

New lesson generation and refinement call the provider. Built-in lessons and export run locally. [`server/src/services/qwenProvider.ts`](https://github.com/yuxuan6426/labor-edu-forge/blob/main/server/src/services/qwenProvider.ts#L110)

Identify the need for provider access and cost checks, then use synthetic fixtures to rehearse.

## Scope and maintenance

Use built-in examples only. Do not read private lessons or configuration, or call a paid model. Classroom readings illustrate a model. Discuss friction, equipment error and local conditions before comparing with measurements. Keep student records and model configuration private.

Check mechanics, lesson timing, all four Word files and editable equations. Update readings, handouts and indexes together on the independent gh-pages branch.

Labor Edu Forge · Code and built-in lessons use Apache-2.0. Keep license and notice files with redistributions.
