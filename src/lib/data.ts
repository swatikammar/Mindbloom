import type { Goal, MoodEntry, RelaxationExercise } from './types';

export const initialGoals: Goal[] = [
  {
    id: 1,
    text: 'Practice 5 minutes of mindfulness meditation daily.',
    completed: true,
  },
  { id: 2, text: 'Go for a 20-minute walk three times this week.', completed: false },
  { id: 3, text: 'Write down one thing I am grateful for each night.', completed: false },
];

export const moodHistory: MoodEntry[] = [
  { date: '2024-07-20T10:00:00Z', mood: 'Good', level: 4 },
  { date: '2024-07-19T18:30:00Z', mood: 'Okay', level: 3 },
  { date: '2024-07-18T12:00:00Z', mood: 'Good', level: 4 },
  { date: '2024-07-17T20:00:00Z', mood: 'Sad', level: 2 },
  { date: '2024-07-16T09:00:00Z', mood: 'Great', level: 5 },
];

export const relaxationExercises: RelaxationExercise[] = [
  {
    id: 'deep-breathing',
    title: 'Deep Breathing',
    description: 'A simple yet powerful technique to calm your nervous system. Inhale for 4 seconds, hold for 4, and exhale for 6.',
    imageId: 'deep-breathing',
  },
  {
    id: 'mindful-walk',
    title: 'Mindful Walk',
    description: 'Pay attention to the sights, sounds, and sensations around you as you walk, bringing your focus to the present moment.',
    imageId: 'mindful-walk',
  },
  {
    id: 'body-scan-meditation',
    title: 'Body Scan Meditation',
    description: 'Bring awareness to different parts of your body, noticing any sensations without judgment to release tension.',
    imageId: 'body-scan-meditation',
  },
  {
    id: 'positive-affirmations',
    title: 'Positive Affirmations',
    description: 'Repeat positive statements about yourself to challenge and overcome self-sabotaging and negative thoughts.',
    imageId: 'positive-affirmations',
  },
  {
    id: 'guided-imagery',
    title: 'Guided Imagery',
    description: 'Visualize a peaceful and serene place, engaging all your senses to transport yourself to a state of calm.',
    imageId: 'guided-imagery',
  },
  {
    id: 'stretching-routine',
    title: 'Gentle Stretching',
    description: 'Release physical tension from your body with a series of slow, gentle stretches for your neck, shoulders, and back.',
    imageId: 'stretching-routine',
  },
];
