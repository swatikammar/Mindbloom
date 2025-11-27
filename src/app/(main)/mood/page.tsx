import { MoodTracker } from '@/components/mood/mood-tracker';
import { moodHistory } from '@/lib/data';

export default function MoodPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          How are you feeling?
        </h1>
      </div>
      <MoodTracker initialHistory={moodHistory} />
    </main>
  );
}
