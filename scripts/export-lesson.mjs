import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { getTemplate, lessonTemplates } from '../server/dist/data/templates.js'
import { buildProjectDocuments } from '../server/dist/services/exportService.js'

const [id, destination, ...extra] = process.argv.slice(2)
const template = getTemplate(id)
if (!template || !destination?.trim() || extra.length) {
  console.error('npm run lesson:export -- <case> <new-folder>')
  for (const lesson of lessonTemplates) console.error(lesson.id, lesson.title)
  process.exitCode = 2
} else {
  // Use the same Word renderer as the workbench without opening data files or model configuration.
  const documents = await buildProjectDocuments({ ...template.content, input: template.input })
  const output = resolve(destination)
  await mkdir(dirname(output), { recursive: true })
  try {
    await mkdir(output)
    for (const { name, buffer } of documents) {
      await writeFile(join(output, name), buffer, { flag: 'wx' })
      console.log(name)
    }
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    console.error('Choose a new output folder. Existing files are never replaced.')
    process.exitCode = 1
  }
}
