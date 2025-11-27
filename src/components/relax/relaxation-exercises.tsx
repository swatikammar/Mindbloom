import type { RelaxationExercise } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function ExerciseCard({ exercise }: { exercise: RelaxationExercise }) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === exercise.imageId);
  
  return (
    <Card className="overflow-hidden h-full flex flex-col group transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-40 w-full">
            {placeholderImage && (
                 <Image
                    src={placeholderImage.imageUrl}
                    alt={placeholderImage.description}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    data-ai-hint={placeholderImage.imageHint}
                />
            )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col">
        <CardTitle className="text-lg font-headline mb-2">{exercise.title}</CardTitle>
        <CardDescription className="text-sm">{exercise.description}</CardDescription>
      </CardContent>
    </Card>
  );
}

export function RelaxationExercises({ exercises }: { exercises: RelaxationExercise[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {exercises.map((exercise) => (
        <ExerciseCard key={exercise.id} exercise={exercise} />
      ))}
    </div>
  );
}
