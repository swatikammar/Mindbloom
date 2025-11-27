import { GoalManager } from '@/components/goals/goal-manager';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function GoalsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Set Your Intentions
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>My Goals</CardTitle>
          <CardDescription>
            Focus on small, achievable steps to build momentum.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GoalManager />
        </CardContent>
      </Card>
    </main>
  );
}
