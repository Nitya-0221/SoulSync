
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ListChecks, PlusCircle, Trash2, Edit3 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

export interface Goal {
  id: string;
  text: string;
  isCompleted: boolean;
  createdAt: Date;
}

const GoalSettingWidget = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoalText, setNewGoalText] = useState('');
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [editingGoalText, setEditingGoalText] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Load goals from localStorage if available (for persistence in prototype)
    const storedGoals = localStorage.getItem('soulSyncGoals');
    if (storedGoals) {
      setGoals(JSON.parse(storedGoals).map((g: Goal) => ({...g, createdAt: new Date(g.createdAt)})));
    }
  }, []);

  useEffect(() => {
    // Save goals to localStorage
    localStorage.setItem('soulSyncGoals', JSON.stringify(goals));
  }, [goals]);

  const handleAddGoal = () => {
    if (newGoalText.trim() === '') {
      toast({ title: "Cannot add empty goal", variant: "destructive" });
      return;
    }
    const newGoal: Goal = {
      id: String(Date.now()),
      text: newGoalText.trim(),
      isCompleted: false,
      createdAt: new Date(),
    };
    setGoals(prevGoals => [newGoal, ...prevGoals]);
    setNewGoalText('');
    toast({ title: "Goal Added!", description: `"${newGoal.text}"`});
  };

  const toggleGoalCompletion = (id: string) => {
    setGoals(prevGoals =>
      prevGoals.map(goal =>
        goal.id === id ? { ...goal, isCompleted: !goal.isCompleted } : goal
      )
    );
  };
  
  const handleEditGoal = (goal: Goal) => {
    setEditingGoalId(goal.id);
    setEditingGoalText(goal.text);
  };

  const handleSaveEdit = () => {
    if (editingGoalId && editingGoalText.trim() !== '') {
      setGoals(prevGoals =>
        prevGoals.map(goal =>
          goal.id === editingGoalId ? { ...goal, text: editingGoalText.trim() } : goal
        )
      );
      toast({ title: "Goal Updated!" });
      setEditingGoalId(null);
      setEditingGoalText('');
    } else {
       toast({ title: "Cannot save empty goal text", variant: "destructive" });
    }
  };


  const handleDeleteGoal = (id: string) => {
    setGoals(prevGoals => prevGoals.filter(goal => goal.id !== id));
    toast({ title: "Goal Removed", variant: "destructive" });
  };

  const completedGoals = goals.filter(goal => goal.isCompleted).length;
  const totalGoals = goals.length;
  const progressPercentage = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  return (
    <Card className="shadow-lg bg-card text-card-foreground col-span-1 md:col-span-2 transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30 flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <ListChecks className="mr-2 h-6 w-6 text-primary" />
          Wellness Goals
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Set and track small, achievable wellness goals.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Add a new goal (e.g., Meditate 5 mins)"
            value={newGoalText}
            onChange={(e) => setNewGoalText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddGoal()}
            className="bg-input text-input-foreground"
          />
          <Button 
            onClick={handleAddGoal} 
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            aria-label="Add new goal"
          >
            <PlusCircle className="h-5 w-5" />
          </Button>
        </div>
        {goals.length > 0 && (
          <div className="space-y-1">
            <Label className="text-sm text-muted-foreground">Progress: {completedGoals} / {totalGoals} completed</Label>
            <Progress value={progressPercentage} className="h-2 [&>div]:bg-primary" />
          </div>
        )}
        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
          {goals.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No goals set yet. Add one above!</p>}
          {goals.map(goal => (
            <div key={goal.id} className="flex items-center space-x-3 p-3 rounded-md border border-border bg-background/30">
              <Checkbox
                id={`goal-${goal.id}`}
                checked={goal.isCompleted}
                onCheckedChange={() => toggleGoalCompletion(goal.id)}
                aria-labelledby={`goal-text-${goal.id}`}
              />
              {editingGoalId === goal.id ? (
                <Input 
                  value={editingGoalText}
                  onChange={(e) => setEditingGoalText(e.target.value)}
                  onBlur={handleSaveEdit}
                  onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
                  autoFocus
                  className="flex-grow h-8 bg-input text-input-foreground"
                  aria-label={`Edit goal text for: ${goal.text}`}
                />
              ) : (
                <label
                  id={`goal-text-${goal.id}`}
                  htmlFor={`goal-${goal.id}`}
                  className={`flex-grow text-sm cursor-pointer ${goal.isCompleted ? 'line-through text-muted-foreground' : 'text-card-foreground'}`}
                >
                  {goal.text}
                </label>
              )}
              {editingGoalId !== goal.id && (
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleEditGoal(goal)} 
                    className="h-7 w-7 text-muted-foreground hover:text-primary"
                    aria-label={`Edit goal: ${goal.text}`}
                  >
                    <Edit3 className="h-4 w-4" />
                 </Button>
              )}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => handleDeleteGoal(goal.id)} 
                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                aria-label={`Delete goal: ${goal.text}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
       {goals.length > 0 && (
        <CardFooter className="text-xs text-muted-foreground">
            Manage your daily or weekly wellness objectives.
        </CardFooter>
      )}
    </Card>
  );
};

export default GoalSettingWidget;
