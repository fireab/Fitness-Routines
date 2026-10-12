import { WeeklyPlan } from '../types';

export const STARTER_WEEKLY_PLAN: WeeklyPlan = {
  id: 'starter-ppl-split',
  name: 'Balanced 4-Day Strength & Hypertrophy',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  days: {
    monday: {
      day: 'monday',
      title: 'Push (Chest, Shoulders & Triceps)',
      isRestDay: false,
      notes: 'Focus on progressive overload and slow, controlled eccentrics on presses.',
      exercises: [
        {
          id: 'ex-mon-1',
          exerciseId: '0025',
          name: 'Barbell Bench Press',
          bodyPart: 'chest',
          target: 'pectorals',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-bench-press.gif',
          sets: 4,
          reps: '8-10',
          restSeconds: 90,
          targetWeight: '60 kg',
          notes: 'Lower smoothly to lower chest, pause briefly, press with power.'
        },
        {
          id: 'ex-mon-2',
          exerciseId: '0314',
          name: 'Incline Dumbbell Bench Press',
          bodyPart: 'chest',
          target: 'upper pectorals',
          equipment: 'dumbbell',
          gifUrl: '/gifs/dumbbell-incline-bench-press.gif',
          sets: 3,
          reps: '10-12',
          restSeconds: 60,
          targetWeight: '22 kg',
          notes: 'Full range of motion stretch at the bottom.'
        },
        {
          id: 'ex-mon-3',
          exerciseId: '0091',
          name: 'Overhead Shoulder Press (Barbell)',
          bodyPart: 'shoulders',
          target: 'anterior delts',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-overhead-press.gif',
          sets: 3,
          reps: '8-10',
          restSeconds: 90,
          targetWeight: '40 kg',
          notes: 'Brace core tightly and drive bar directly overhead.'
        },
        {
          id: 'ex-mon-4',
          exerciseId: '0334',
          name: 'Dumbbell Lateral Raise',
          bodyPart: 'shoulders',
          target: 'lateral delts',
          equipment: 'dumbbell',
          gifUrl: '/gifs/dumbbell-lateral-raise.gif',
          sets: 4,
          reps: '12-15',
          restSeconds: 60,
          targetWeight: '10 kg',
          notes: 'Lead with elbows, avoid swinging torso.'
        },
        {
          id: 'ex-mon-5',
          exerciseId: '0201',
          name: 'Triceps Rope Pushdown',
          bodyPart: 'upper arms',
          target: 'triceps',
          equipment: 'cable',
          gifUrl: '/gifs/cable-pushdown.gif',
          sets: 3,
          reps: '12-15',
          restSeconds: 60,
          targetWeight: '25 kg',
          notes: 'Flare rope out at bottom for peak contraction.'
        }
      ]
    },
    tuesday: {
      day: 'tuesday',
      title: 'Pull (Back & Biceps)',
      isRestDay: false,
      notes: 'Drive through your elbows to engage lats and mid-back.',
      exercises: [
        {
          id: 'ex-tue-1',
          exerciseId: '0652',
          name: 'Pull-up',
          bodyPart: 'back',
          target: 'lats',
          equipment: 'body weight',
          gifUrl: '/gifs/pull-up.gif',
          sets: 4,
          reps: '6-10',
          restSeconds: 90,
          targetWeight: 'Bodyweight',
          notes: 'Full dead hang at bottom, chin clearly over bar.'
        },
        {
          id: 'ex-tue-2',
          exerciseId: '0027',
          name: 'Barbell Bent Over Row',
          bodyPart: 'back',
          target: 'upper back & lats',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-bent-over-row.gif',
          sets: 4,
          reps: '8-10',
          restSeconds: 90,
          targetWeight: '50 kg',
          notes: 'Maintain neutral spine, pull into belly button.'
        },
        {
          id: 'ex-tue-3',
          exerciseId: '0861',
          name: 'Cable Seated Row',
          bodyPart: 'back',
          target: 'rhomboids & mid lats',
          equipment: 'cable',
          gifUrl: '/gifs/cable-seated-row.gif',
          sets: 3,
          reps: '10-12',
          restSeconds: 60,
          targetWeight: '45 kg',
          notes: 'Pause 1 second on contraction, slow 2-second negative.'
        },
        {
          id: 'ex-tue-4',
          exerciseId: '0285',
          name: 'Dumbbell Bicep Curl',
          bodyPart: 'upper arms',
          target: 'biceps',
          equipment: 'dumbbell',
          gifUrl: '/gifs/dumbbell-bicep-curl.gif',
          sets: 3,
          reps: '10-12',
          restSeconds: 60,
          targetWeight: '14 kg',
          notes: 'Supinate wrists as you curl up for maximal peak.'
        },
        {
          id: 'ex-tue-5',
          exerciseId: '0031',
          name: 'Barbell Bicep Curl',
          bodyPart: 'upper arms',
          target: 'biceps & forearms',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-curl.gif',
          sets: 3,
          reps: '10-12',
          restSeconds: 60,
          targetWeight: '25 kg',
          notes: 'Keep elbows pinned to sides.'
        }
      ]
    },
    wednesday: {
      day: 'wednesday',
      title: 'Rest & Recovery / Mobility',
      isRestDay: true,
      notes: 'Active recovery day. 20-30 min light walk, mobility stretches, hydration and sleep.',
      exercises: []
    },
    thursday: {
      day: 'thursday',
      title: 'Legs & Core',
      isRestDay: false,
      notes: 'Heavy compound leg day. Warm up knees and hips thoroughly.',
      exercises: [
        {
          id: 'ex-thu-1',
          exerciseId: '0043',
          name: 'Barbell Full Squat',
          bodyPart: 'upper legs',
          target: 'quads & glutes',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-squat.gif',
          sets: 4,
          reps: '6-8',
          restSeconds: 120,
          targetWeight: '80 kg',
          notes: 'Depth below parallel, push evenly through whole foot.'
        },
        {
          id: 'ex-thu-2',
          exerciseId: '0085',
          name: 'Romanian Deadlift',
          bodyPart: 'upper legs',
          target: 'hamstrings & glutes',
          equipment: 'barbell',
          gifUrl: '/gifs/barbell-romanian-deadlift.gif',
          sets: 3,
          reps: '8-10',
          restSeconds: 90,
          targetWeight: '70 kg',
          notes: 'Push hips back, feel hamstring tension, keep back flat.'
        },
        {
          id: 'ex-thu-3',
          exerciseId: '2287',
          name: 'Leg Press',
          bodyPart: 'upper legs',
          target: 'quads',
          equipment: 'leverage machine',
          gifUrl: '/gifs/leg-press.gif',
          sets: 3,
          reps: '10-12',
          restSeconds: 90,
          targetWeight: '140 kg',
          notes: 'Do not lock out knees at top. Steady cadence.'
        },
        {
          id: 'ex-thu-4',
          exerciseId: '0472',
          name: 'Hanging Leg Raise',
          bodyPart: 'waist',
          target: 'lower abs',
          equipment: 'body weight',
          gifUrl: '/gifs/hanging-leg-raise.gif',
          sets: 3,
          reps: '12-15',
          restSeconds: 60,
          notes: 'Lift with abs rather than swinging with hips.'
        },
        {
          id: 'ex-thu-5',
          exerciseId: '0464',
          name: 'Plank',
          bodyPart: 'waist',
          target: 'core endurance',
          equipment: 'body weight',
          gifUrl: '/gifs/plank.gif',
          sets: 3,
          reps: '45-60s',
          restSeconds: 45,
          notes: 'Keep glutes and abs locked tight like a steel rod.'
        }
      ]
    },
    friday: {
      day: 'friday',
      title: 'Upper Body Pump & Accessories',
      isRestDay: false,
      notes: 'High-volume hypertrophy day for upper physique balance.',
      exercises: [
        {
          id: 'ex-fri-1',
          exerciseId: '0662',
          name: 'Push-up (Tempo)',
          bodyPart: 'chest',
          target: 'pectorals',
          equipment: 'body weight',
          gifUrl: '/gifs/push-up.gif',
          sets: 3,
          reps: '15-20',
          restSeconds: 60,
          notes: 'Controlled 2 second drop, explosive press.'
        },
        {
          id: 'ex-fri-2',
          exerciseId: '0334',
          name: 'Dumbbell Lateral Raise',
          bodyPart: 'shoulders',
          target: 'lateral delts',
          equipment: 'dumbbell',
          gifUrl: '/gifs/dumbbell-lateral-raise.gif',
          sets: 4,
          reps: '15',
          restSeconds: 45,
          targetWeight: '8 kg',
          notes: 'Focus on pure delt burn.'
        },
        {
          id: 'ex-fri-3',
          exerciseId: '0060',
          name: 'Barbell Skull Crusher',
          bodyPart: 'upper arms',
          target: 'triceps long head',
          equipment: 'barbell',
          gifUrl: '/gifs/skull-crusher.gif',
          sets: 3,
          reps: '12',
          restSeconds: 60,
          targetWeight: '20 kg',
          notes: 'Elbows stable, deep stretch behind forehead.'
        },
        {
          id: 'ex-fri-4',
          exerciseId: '0285',
          name: 'Dumbbell Bicep Curl',
          bodyPart: 'upper arms',
          target: 'biceps',
          equipment: 'dumbbell',
          gifUrl: '/gifs/dumbbell-bicep-curl.gif',
          sets: 3,
          reps: '12',
          restSeconds: 60,
          targetWeight: '12 kg',
          notes: 'Squeeze hard at top.'
        }
      ]
    },
    saturday: {
      day: 'saturday',
      title: 'Cardio & Abs / Outdoor Sport',
      isRestDay: true,
      notes: 'Active weekend day. Cardio, running, swimming or full rest.',
      exercises: []
    },
    sunday: {
      day: 'sunday',
      title: 'Full Rest & Nutrition Prep',
      isRestDay: true,
      notes: 'Relax, recover, meal prep and plan the upcoming week.',
      exercises: []
    }
  }
};

export const TEMPLATE_PRESETS: { id: string; name: string; description: string; plan: WeeklyPlan }[] = [
  {
    id: 'starter-ppl-split',
    name: '4-Day Push / Pull / Legs Split',
    description: 'The golden standard split for balanced hypertrophy, strength, and adequate recovery days.',
    plan: STARTER_WEEKLY_PLAN
  },
  {
    id: 'full-body-3day',
    name: '3-Day Full Body Classic',
    description: 'Perfect for busy schedules. Hits every major muscle group 3 times a week (Mon, Wed, Fri).',
    plan: {
      id: 'full-body-3day',
      name: '3-Day Full Body Classic',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      days: {
        monday: {
          day: 'monday',
          title: 'Full Body A (Squat & Press Focus)',
          isRestDay: false,
          notes: 'Heavy compounds with full body engagement.',
          exercises: [
            {
              id: 'fb-m-1',
              exerciseId: '0043',
              name: 'Barbell Full Squat',
              bodyPart: 'upper legs',
              target: 'quads',
              equipment: 'barbell',
              gifUrl: '/gifs/barbell-squat.gif',
              sets: 4,
              reps: '8',
              restSeconds: 90,
              targetWeight: '70 kg'
            },
            {
              id: 'fb-m-2',
              exerciseId: '0025',
              name: 'Barbell Bench Press',
              bodyPart: 'chest',
              target: 'pectorals',
              equipment: 'barbell',
              gifUrl: '/gifs/barbell-bench-press.gif',
              sets: 4,
              reps: '8-10',
              restSeconds: 90,
              targetWeight: '60 kg'
            },
            {
              id: 'fb-m-3',
              exerciseId: '0027',
              name: 'Barbell Bent Over Row',
              bodyPart: 'back',
              target: 'lats',
              equipment: 'barbell',
              gifUrl: '/gifs/barbell-bent-over-row.gif',
              sets: 3,
              reps: '10',
              restSeconds: 90,
              targetWeight: '50 kg'
            },
            {
              id: 'fb-m-4',
              exerciseId: '0464',
              name: 'Plank',
              bodyPart: 'waist',
              target: 'core',
              equipment: 'body weight',
              gifUrl: '/gifs/plank.gif',
              sets: 3,
              reps: '60s',
              restSeconds: 45
            }
          ]
        },
        tuesday: {
          day: 'tuesday',
          title: 'Rest Day',
          isRestDay: true,
          exercises: []
        },
        wednesday: {
          day: 'wednesday',
          title: 'Full Body B (Deadlift & Pull Focus)',
          isRestDay: false,
          notes: 'Posterior chain and vertical pressing.',
          exercises: [
            {
              id: 'fb-w-1',
              exerciseId: '0032',
              name: 'Barbell Deadlift',
              bodyPart: 'back',
              target: 'erectors & hamstrings',
              equipment: 'barbell',
              gifUrl: '/gifs/barbell-deadlift.gif',
              sets: 3,
              reps: '5',
              restSeconds: 120,
              targetWeight: '90 kg'
            },
            {
              id: 'fb-w-2',
              exerciseId: '0652',
              name: 'Pull-up',
              bodyPart: 'back',
              target: 'lats',
              equipment: 'body weight',
              gifUrl: '/gifs/pull-up.gif',
              sets: 3,
              reps: '8-10',
              restSeconds: 90
            },
            {
              id: 'fb-w-3',
              exerciseId: '0091',
              name: 'Overhead Shoulder Press (Barbell)',
              bodyPart: 'shoulders',
              target: 'delts',
              equipment: 'barbell',
              gifUrl: '/gifs/barbell-overhead-press.gif',
              sets: 3,
              reps: '8-10',
              restSeconds: 90,
              targetWeight: '35 kg'
            },
            {
              id: 'fb-w-4',
              exerciseId: '0001',
              name: 'Sit-up',
              bodyPart: 'waist',
              target: 'abs',
              equipment: 'body weight',
              gifUrl: '/gifs/sit-up.gif',
              sets: 3,
              reps: '15-20',
              restSeconds: 45
            }
          ]
        },
        thursday: {
          day: 'thursday',
          title: 'Rest Day',
          isRestDay: true,
          exercises: []
        },
        friday: {
          day: 'friday',
          title: 'Full Body C (Hypertrophy & Pump)',
          isRestDay: false,
          notes: 'Higher rep ranges and dumbbell accessory work.',
          exercises: [
            {
              id: 'fb-f-1',
              exerciseId: '0314',
              name: 'Incline Dumbbell Bench Press',
              bodyPart: 'chest',
              target: 'pectorals',
              equipment: 'dumbbell',
              gifUrl: '/gifs/dumbbell-incline-bench-press.gif',
              sets: 3,
              reps: '10-12',
              restSeconds: 60,
              targetWeight: '20 kg'
            },
            {
              id: 'fb-f-2',
              exerciseId: '0336',
              name: 'Dumbbell Lunge',
              bodyPart: 'upper legs',
              target: 'quads',
              equipment: 'dumbbell',
              gifUrl: '/gifs/dumbbell-lunge.gif',
              sets: 3,
              reps: '10 / leg',
              restSeconds: 60,
              targetWeight: '14 kg'
            },
            {
              id: 'fb-f-3',
              exerciseId: '0285',
              name: 'Dumbbell Bicep Curl',
              bodyPart: 'upper arms',
              target: 'biceps',
              equipment: 'dumbbell',
              gifUrl: '/gifs/dumbbell-bicep-curl.gif',
              sets: 3,
              reps: '12',
              restSeconds: 60,
              targetWeight: '12 kg'
            },
            {
              id: 'fb-f-4',
              exerciseId: '0201',
              name: 'Cable Triceps Pushdown',
              bodyPart: 'upper arms',
              target: 'triceps',
              equipment: 'cable',
              gifUrl: '/gifs/cable-pushdown.gif',
              sets: 3,
              reps: '15',
              restSeconds: 60,
              targetWeight: '20 kg'
            }
          ]
        },
        saturday: {
          day: 'saturday',
          title: 'Weekend Active Rest',
          isRestDay: true,
          exercises: []
        },
        sunday: {
          day: 'sunday',
          title: 'Recovery & Reset',
          isRestDay: true,
          exercises: []
        }
      }
    }
  }
];
