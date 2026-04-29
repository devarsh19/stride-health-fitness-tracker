// Activity catalog. caloriesPerUnit is an estimate for an ~70kg adult.
// Extend freely; IDs must be stable.
export const ACTIVITIES = [
  // Cardio
  { id: 'brisk-walk',     label: 'Brisk Walking',       icon: '🚶',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 5,    category: 'Cardio' },
  { id: 'running',        label: 'Running',             icon: '🏃',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 11,   category: 'Cardio' },
  { id: 'jogging',        label: 'Jogging',             icon: '🏃',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 8,    category: 'Cardio' },
  { id: 'cycling',        label: 'Cycling',             icon: '🚴',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 8,    category: 'Cardio' },
  { id: 'swimming',       label: 'Swimming',            icon: '🏊',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 9,    category: 'Cardio' },
  { id: 'skipping',       label: 'Jump Rope',           icon: '🪢',   unit: 'min',  defaultTarget: 15,    caloriesPerUnit: 12,   category: 'Cardio' },
  { id: 'dancing',        label: 'Dancing',             icon: '💃',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 6,    category: 'Cardio' },
  { id: 'stairs',         label: 'Stair Climbing',      icon: '🪜',   unit: 'min',  defaultTarget: 15,    caloriesPerUnit: 9,    category: 'Cardio' },

  // Strength & Body Building
  { id: 'gym',            label: 'Gym Workout',         icon: '🏋️',   unit: 'min',  defaultTarget: 60,    caloriesPerUnit: 7,    category: 'Strength & Body Building' },
  { id: 'weightlifting',  label: 'Weight Lifting',      icon: '🏋️',   unit: 'min',  defaultTarget: 45,    caloriesPerUnit: 6,    category: 'Strength & Body Building' },
  { id: 'pushups',        label: 'Push-ups',            icon: '💪',   unit: 'reps', defaultTarget: 20,    caloriesPerUnit: 0.4,  category: 'Strength & Body Building' },
  { id: 'pullups',        label: 'Pull-ups',            icon: '💪',   unit: 'reps', defaultTarget: 10,    caloriesPerUnit: 1.0,  category: 'Strength & Body Building' },
  { id: 'squats',         label: 'Squats',              icon: '🦵',   unit: 'reps', defaultTarget: 30,    caloriesPerUnit: 0.35, category: 'Strength & Body Building' },
  { id: 'lunges',         label: 'Lunges',              icon: '🦵',   unit: 'reps', defaultTarget: 20,    caloriesPerUnit: 0.4,  category: 'Strength & Body Building' },
  { id: 'situps',         label: 'Sit-ups',             icon: '🤸',   unit: 'reps', defaultTarget: 30,    caloriesPerUnit: 0.3,  category: 'Strength & Body Building' },
  { id: 'crunches',       label: 'Crunches',            icon: '🤸',   unit: 'reps', defaultTarget: 30,    caloriesPerUnit: 0.25, category: 'Strength & Body Building' },
  { id: 'burpees',        label: 'Burpees',             icon: '🔥',   unit: 'reps', defaultTarget: 20,    caloriesPerUnit: 0.8,  category: 'Strength & Body Building' },
  { id: 'plank',          label: 'Plank Hold',          icon: '🧱',   unit: 'min',  defaultTarget: 3,     caloriesPerUnit: 4,    category: 'Strength & Body Building' },

  // Flexibility / Mind
  { id: 'yoga',           label: 'Yoga',                icon: '🧘',   unit: 'min',  defaultTarget: 30,    caloriesPerUnit: 4,    category: 'Flexibility' },
  { id: 'stretching',     label: 'Stretching',          icon: '🤸',   unit: 'min',  defaultTarget: 15,    caloriesPerUnit: 2.5,  category: 'Flexibility' },
  { id: 'meditation',     label: 'Meditation',          icon: '🧘',   unit: 'min',  defaultTarget: 10,    caloriesPerUnit: 1,    category: 'Mind' },
  { id: 'breathwork',     label: 'Breathwork',          icon: '🌬️',   unit: 'min',  defaultTarget: 10,    caloriesPerUnit: 1,    category: 'Mind' },

  // Lifestyle / Health
  { id: 'water',          label: 'Drink Water (glass)', icon: '💧',   unit: 'glasses', defaultTarget: 8,  caloriesPerUnit: 0,    category: 'Lifestyle' },
  { id: 'steps',          label: 'Daily Steps',         icon: '👣',   unit: 'steps', defaultTarget: 10000, caloriesPerUnit: 0.04, category: 'Lifestyle' },
  { id: 'sleep',          label: 'Sleep 7+ hours',      icon: '😴',   unit: 'hours', defaultTarget: 8,   caloriesPerUnit: 0,    category: 'Lifestyle' },
  { id: 'no-sugar',       label: 'No Added Sugar',      icon: '🚫',   unit: 'day',  defaultTarget: 1,    caloriesPerUnit: 0,    category: 'Lifestyle' },
  { id: 'journaling',     label: 'Journaling',          icon: '📓',   unit: 'min',  defaultTarget: 10,   caloriesPerUnit: 0,    category: 'Lifestyle' },
  { id: 'healthy-meal',   label: 'Healthy Meal',        icon: '🥗',   unit: 'meal', defaultTarget: 3,    caloriesPerUnit: 0,    category: 'Lifestyle' },

  // Sports
  { id: 'badminton',      label: 'Badminton',           icon: '🏸',   unit: 'min',  defaultTarget: 30,   caloriesPerUnit: 7,    category: 'Sports' },
  { id: 'tennis',         label: 'Tennis',              icon: '🎾',   unit: 'min',  defaultTarget: 30,   caloriesPerUnit: 8,    category: 'Sports' },
  { id: 'football',       label: 'Football',            icon: '⚽',   unit: 'min',  defaultTarget: 30,   caloriesPerUnit: 9,    category: 'Sports' },
  { id: 'basketball',     label: 'Basketball',          icon: '🏀',   unit: 'min',  defaultTarget: 30,   caloriesPerUnit: 8,    category: 'Sports' },
  { id: 'cricket',        label: 'Cricket',             icon: '🏏',   unit: 'min',  defaultTarget: 30,   caloriesPerUnit: 5,    category: 'Sports' },
]

export const ACTIVITY_MAP = Object.fromEntries(ACTIVITIES.map(a => [a.id, a]))

export const iconFor = (activityId) => ACTIVITY_MAP[activityId]?.icon || '✨'

// Adjust calories by user weight (simple linear factor).
export function caloriesFor(activityId, target, weightKg = 70) {
  const a = ACTIVITY_MAP[activityId]
  if (!a) return 0
  const factor = Math.max(0.5, Math.min(2, weightKg / 70))
  return Math.round(a.caloriesPerUnit * target * factor)
}
