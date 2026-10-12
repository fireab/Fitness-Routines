import { Exercise } from '../types';

export const FALLBACK_EXERCISES: Exercise[] = [
  {
    id: '0025',
    name: 'barbell bench press',
    bodyPart: 'chest',
    target: 'pectorals',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-bench-press.gif',
    instructions: 'Lie flat on bench, grip bar slightly wider than shoulder width. Lower bar smoothly to mid-chest, keeping elbows at roughly 45 degrees, then drive bar back up.'
  },
  {
    id: '0314',
    name: 'dumbbell incline bench press',
    bodyPart: 'chest',
    target: 'upper pectorals',
    equipment: 'dumbbell',
    gifUrl: '/gifs/dumbbell-incline-bench-press.gif',
    instructions: 'Lie on an inclined bench (30-45 degrees). Press dumbbells upwards above upper chest until arms extend. Lower smoothly with full stretch.'
  },
  {
    id: '0662',
    name: 'push-up',
    bodyPart: 'chest',
    target: 'pectorals',
    equipment: 'body weight',
    gifUrl: '/gifs/push-up.gif',
    instructions: 'Plank position with hands slightly wider than shoulders. Maintain straight spine and tight core as you lower chest to floor, then press back up.'
  },
  {
    id: '0032',
    name: 'barbell deadlift',
    bodyPart: 'back',
    target: 'erectors & glutes',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-deadlift.gif',
    instructions: 'Stand with feet hip-width under barbell. Hinge at hips with flat back, grip bar, pull slack out, and drive through floor to stand tall.'
  },
  {
    id: '0043',
    name: 'barbell full squat',
    bodyPart: 'upper legs',
    target: 'quads',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-squat.gif',
    instructions: 'Barbell across upper back. Descend under control with knees tracking over toes until thighs reach parallel. Drive up firmly.'
  },
  {
    id: '0027',
    name: 'barbell bent over row',
    bodyPart: 'back',
    target: 'lats & upper back',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-bent-over-row.gif',
    instructions: 'Hinge hips forward at 45 degrees with flat back. Pull bar into lower abdomen, squeezing lats and shoulder blades.'
  },
  {
    id: '0652',
    name: 'pull-up',
    bodyPart: 'back',
    target: 'lats',
    equipment: 'body weight',
    gifUrl: '/gifs/pull-up.gif',
    instructions: 'Overhand grip on bar. Pull yourself straight up until chin clears bar. Lower under control to a full dead hang.'
  },
  {
    id: '0861',
    name: 'cable seated row',
    bodyPart: 'back',
    target: 'rhomboids & lats',
    equipment: 'cable',
    gifUrl: '/gifs/cable-seated-row.gif',
    instructions: 'Sit tall with knees slightly bent. Pull handle into torso without excessive leaning backward. Squeeze shoulder blades.'
  },
  {
    id: '0091',
    name: 'barbell overhead shoulder press',
    bodyPart: 'shoulders',
    target: 'delts',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-overhead-press.gif',
    instructions: 'Grip bar at shoulder-width at clavicle height. Press overhead in a straight bar path, locking out elbows with core braced.'
  },
  {
    id: '0334',
    name: 'dumbbell lateral raise',
    bodyPart: 'shoulders',
    target: 'side delts',
    equipment: 'dumbbell',
    gifUrl: '/gifs/dumbbell-lateral-raise.gif',
    instructions: 'Raise dumbbells to sides with slight bend in elbows until parallel to ground. Lead with elbows and control the descent.'
  },
  {
    id: '0285',
    name: 'dumbbell bicep curl',
    bodyPart: 'upper arms',
    target: 'biceps',
    equipment: 'dumbbell',
    gifUrl: '/gifs/dumbbell-bicep-curl.gif',
    instructions: 'Hold dumbbells by sides. Curl up while rotating palms upward. Keep elbows tucked to sides throughout motion.'
  },
  {
    id: '0201',
    name: 'cable triceps pushdown',
    bodyPart: 'upper arms',
    target: 'triceps',
    equipment: 'cable',
    gifUrl: '/gifs/cable-pushdown.gif',
    instructions: 'Attach bar or rope to cable. Keep elbows pinned to sides and push downward until arms fully extend.'
  },
  {
    id: '0085',
    name: 'barbell romanian deadlift',
    bodyPart: 'upper legs',
    target: 'hamstrings & glutes',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-romanian-deadlift.gif',
    instructions: 'Hold barbell with soft knees. Push hips back as bar slides down thighs until hamstring tension is felt, then squeeze glutes to return.'
  },
  {
    id: '2287',
    name: 'leg press',
    bodyPart: 'upper legs',
    target: 'quads',
    equipment: 'leverage machine',
    gifUrl: '/gifs/leg-press.gif',
    instructions: 'Position feet shoulder-width on sled. Lower sled smoothly toward chest, then press firmly through full foot.'
  },
  {
    id: '0472',
    name: 'hanging leg raise',
    bodyPart: 'waist',
    target: 'lower abs',
    equipment: 'body weight',
    gifUrl: '/gifs/hanging-leg-raise.gif',
    instructions: 'Hang from bar with straight arms. Raise legs up to waist height by contracting abdominals, avoiding swing momentum.'
  },
  {
    id: '0464',
    name: 'front plank',
    bodyPart: 'waist',
    target: 'core',
    equipment: 'body weight',
    gifUrl: '/gifs/plank.gif',
    instructions: 'Rest on forearms and toes. Brace core and glutes, maintaining rigid straight bodyline from head to heels.'
  },
  {
    id: '0060',
    name: 'barbell skull crusher',
    bodyPart: 'upper arms',
    target: 'triceps',
    equipment: 'barbell',
    gifUrl: '/gifs/skull-crusher.gif',
    instructions: 'Lie on flat bench with arms straight up. Bend only elbows to lower bar to forehead, then press back up.'
  },
  {
    id: '0001',
    name: 'sit-up',
    bodyPart: 'waist',
    target: 'abs',
    equipment: 'body weight',
    gifUrl: '/gifs/sit-up.gif',
    instructions: 'Lie flat with knees bent. Contract abdominals to curl torso upward toward knees, then lower smoothly.'
  },
  {
    id: '0336',
    name: 'dumbbell lunge',
    bodyPart: 'upper legs',
    target: 'quads & glutes',
    equipment: 'dumbbell',
    gifUrl: '/gifs/dumbbell-lunge.gif',
    instructions: 'Step forward with dumbbells at sides. Lower until front thigh is parallel to ground, then push back to start.'
  },
  {
    id: '0031',
    name: 'barbell bicep curl',
    bodyPart: 'upper arms',
    target: 'biceps',
    equipment: 'barbell',
    gifUrl: '/gifs/barbell-curl.gif',
    instructions: 'Stand tall with underhand barbell grip. Curl bar upward towards shoulders, contracting biceps at top.'
  }
];
