'use client';

import { initialGoals } from '@/lib/data';
import type { Goal } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function GoalManager() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [newGoal, setNewGoal] = useState('');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.trim()) {
      setGoals([
        ...goals,
        { id: Date.now(), text: newGoal.trim(), completed: false },
      ]);
      setNewGoal('');
    }
  };

  const toggleGoal = (id: number) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const deleteGoal = (id: number) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAddGoal} className="flex gap-2">
        <Input
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          placeholder="Add a new goal..."
        />
        <Button type="submit" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </form>
      <div className="space-y-2">
        <AnimatePresence>
        {goals.map((goal) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
            layout
            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
          >
            <Checkbox
              id={`goal-${goal.id}`}
              checked={goal.completed}
              onCheckedChange={() => toggleGoal(goal.id)}
            />
            <label
              htmlFor={`goal-${goal.id}`}
              className={`flex-1 text-sm ${
                goal.completed ? 'text-muted-foreground line-through' : ''
              }`}
            >
              {goal.text}
            </label>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => deleteGoal(goal.id)}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </motion.div>
        ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
