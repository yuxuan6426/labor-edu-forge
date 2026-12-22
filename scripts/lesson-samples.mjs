// Run after npm ci and npm run build -w @labor-edu-forge/server.
// Emit built-in classroom readings only. Never load the server or saved project files.
import { inclinedPlaneGeometry, sampleLever, samplePulley } from '@labor-edu-forge/shared'
import { getTemplate } from '../server/dist/data/templates.js'

const examples = ['inclined-plane', 'lever-weighing', 'pulley-watering'].map(getTemplate)
const [ramp, lever, pulley] = examples.map(example => example.content.animation)
const lessons = examples.map(({ id, title, input, content }) => ({
  id, title, minutes: input.durationMinutes, grade: input.gradeLevel,
  question: content.studentTaskSheet.reflectionQuestions[1],
  materials: content.lessonDesign.materials[0],
  activity: content.studentTaskSheet.steps[1],
  evidence: content.studentTaskSheet.recordPrompts[1].hint,
  standard: content.rubric.dimensions.find(row => row.dimension === '科学理解').excellent,
  timetable: content.lessonDesign.teachingProcess.map(({ stage, minutes }) => ({ stage, minutes })),
}))

function series(steps, sample) {
  return Array.from({ length: steps + 1 }, (_, i) => sample(i, i / steps))
}
const time = (parameters, fraction) => parameters.moveStart + fraction * parameters.moveDuration
const height = 0.5 // metres, held constant across angles in the classroom comparison
const slopes = series(20, i => {
  const angleDegrees = 10 + i
  const { angle, pull, friction, weight } = inclinedPlaneGeometry({ ...ramp.inclinedPlane, angleDegrees })
  const travel = height / Math.sin(angle)
  return { angleDegrees, height, pull, travel, work: pull * travel, useful: weight * height, loss: friction * travel }
})
const arms = series(30, (_, fraction) => {
  const { counterArmM, handForce, loadTorque, counterTorque, balanced } =
    sampleLever(lever.lever, time(lever.lever, fraction))
  return { counterArmM, handForce, loadTorque, counterTorque, balanced }
})
const buckets = series(40, (_, fraction) => ['fixed', 'movable'].map(mode => {
  const { liftedM, pulledM, tension, wheel, movingWheel, hook, freeEnd, wheelAngle, movingAngle, ropePath } =
    samplePulley({ ...pulley.pulley, mode }, time(pulley.pulley, fraction))
  return { mode, liftedM, pulledM, tension, wheel, movingWheel, hook, freeEnd, wheelAngle, movingAngle, ropePath }
}))

console.log(JSON.stringify({ lessons, slopes, arms, buckets }))
