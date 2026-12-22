import JSZip from 'jszip'
import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  WidthType,
  TableLayoutType,
} from 'docx'
import type { LessonProject } from '@labor-edu-forge/shared'
import { documentFont, wordRuns } from './wordMath.js'

type DocumentInput = Omit<LessonProject, 'id' | 'createdAt' | 'updatedAt'>

const title = (text: string) => new Paragraph({ children: wordRuns(text), heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER })
const heading = (text: string) => new Paragraph({ children: wordRuns(text), heading: HeadingLevel.HEADING_1 })
const line = (text: string, legacy = true, keepNext = false) => new Paragraph({ children: wordRuns(text, legacy), keepNext, spacing: { after: 100, line: 280 } })
const bullets = (items: string[]) => items.map((text) => new Paragraph({ children: wordRuns(text), bullet: { level: 0 }, spacing: { after: 60, line: 280 } }))
const cell = (text: string) => new TableCell({ margins: { top: 100, bottom: 100, left: 100, right: 100 }, children: [line(text)] })

function documentWith(children: Array<Paragraph | Table>) {
  return new Document({
    creator: '劳育备课工坊',
    styles: { default: {
      document: { run: { font: documentFont, size: 22, color: '000000', language: { value: 'en-US', eastAsia: 'zh-CN' } }, paragraph: { spacing: { line: 300, after: 120 } } },
      title: { run: { font: documentFont, size: 36, bold: true, color: '000000' }, paragraph: { spacing: { after: 240 }, keepNext: true } },
      heading1: { run: { font: documentFont, size: 26, bold: true, color: '000000' }, paragraph: { spacing: { before: 200, after: 100 }, keepNext: true } },
    } },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children }],
  })
}

async function lessonDesignDoc(project: DocumentInput) {
  const lesson = project.lessonDesign
  const processTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    columnWidths: [1150, 750, 2600, 2600, 2538],
    rows: [
      new TableRow({ tableHeader: true, children: ['教学环节', '分钟', '教师活动', '学生活动', '设计意图'].map(cell) }),
      ...lesson.teachingProcess.map((step) => new TableRow({ cantSplit: true, children: [
        cell(step.stage), cell(`${step.minutes}`), cell(step.teacherActions.join('\n')),
        cell(step.studentActions.join('\n')), cell(step.intention),
      ] })),
    ],
  })
  return Packer.toBuffer(documentWith([
    title(lesson.title),
    line(`${project.input.gradeLevel} · ${project.input.durationMinutes} 分钟 · ${project.input.subject}融合`),
    heading('课程概述'), line(lesson.overview),
    heading('教学目标'), ...bullets(lesson.objectives),
    heading('教学重点'), ...bullets(lesson.keyPoints),
    heading('教学难点'), ...bullets(lesson.difficultPoints),
    heading('材料准备'), ...bullets(lesson.materials),
    heading('安全提示'), ...bullets(lesson.safetyNotes),
    heading('教学流程'), processTable,
    heading('课后反思'), line(lesson.reflectionPrompt),
  ]))
}

async function taskSheetDoc(project: DocumentInput) {
  const task = project.studentTaskSheet
  return Packer.toBuffer(documentWith([
    title(task.title), heading('任务目标'), line(task.taskGoal),
    heading('课前准备'), ...bullets(task.preparation),
    heading('任务步骤'), ...task.steps.map((text, index) => line(`${index + 1}. ${text}`)),
    heading('观察与记录'), ...task.recordPrompts.flatMap((item) => [line(item.label, true, true), line(`记录提示：${item.hint}`, true, true), line('________________________________________________________________')]),
    heading('反思问题'), ...bullets(task.reflectionQuestions),
  ]))
}

async function rubricDoc(project: DocumentInput) {
  const rubric = project.rubric
  return Packer.toBuffer(documentWith([
    title(rubric.title),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      columnWidths: [1500, 2712, 2713, 2713],
      rows: [
        new TableRow({ tableHeader: true, children: ['评价维度', '表现优秀', '达到要求', '继续发展'].map(cell) }),
        ...rubric.dimensions.map((item) => new TableRow({ cantSplit: true, children: [cell(item.dimension), cell(item.excellent), cell(item.competent), cell(item.developing)] })),
      ],
    }),
    heading('使用建议'), line('建议在活动前公开量规，活动中用于观察记录，活动后由学生自评、同伴互评与教师评价共同完成。'),
  ]))
}

// One classroom cue per simultaneous action, even when the ramp moves five SVG objects together.
function cues(animation: LessonProject['animation']) {
  const groups = new Map<string, { at: number, action: string, duration?: number, labels: string[] }>()
  const actions = { move: '移动', rotate: '转动', highlight: '突出显示', showText: '更新说明', fade: '调整显隐' }
  for (const { at, action, duration, targetId } of animation.timeline) {
    const key = JSON.stringify([at, action, duration])
    const label = animation.objects.find(item => item.id === targetId)?.label ?? targetId
    if (!groups.has(key)) groups.set(key, { at, action: actions[action], duration, labels: [] })
    groups.get(key)!.labels.push(label)
  }
  return Array.from(groups.values()).sort((a, b) => a.at - b.at).map(({ at, action, duration, labels }) =>
    line(`${at} 秒：${labels.join('、')}开始${action}${duration ? `，持续 ${duration} 秒` : ''}。`, true))
}

async function animationDoc(project: DocumentInput) {
  const animation = project.animation
  return Packer.toBuffer(documentWith([
    title(animation.title),
    heading('演示原理'), line(animation.principle, true),
    heading('课堂使用提示'), line(animation.teacherTip, true),
    heading('演示步骤'), ...cues(animation),
    heading('字幕'), ...animation.captions.map((item) => line(`${item.at} 秒：${item.text}`, true)),
    heading('安全提示'), ...bullets(animation.safetyNotes),
  ]))
}

export async function buildProjectDocuments(project: DocumentInput) {
  const documents = await Promise.all([
    lessonDesignDoc(project), taskSheetDoc(project), rubricDoc(project), animationDoc(project),
  ])
  const names = ['01_教学设计.docx', '02_学习任务单.docx', '03_评价量表.docx', '04_动画演示说明.docx']
  return documents.map((buffer, index) => ({ name: names[index], buffer }))
}

export async function buildProjectArchive(project: LessonProject) {
  const zip = new JSZip()
  for (const { name, buffer } of await buildProjectDocuments(project)) zip.file(name, buffer)
  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 6 } })
}
