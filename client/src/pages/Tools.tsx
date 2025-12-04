import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/lib/auth";
import type { Task } from "@shared/schema";
import { 
  FileText, 
  Sparkles, 
  CheckSquare, 
  Quote,
  Plus,
  Trash2,
  RefreshCw,
  Clock,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import { useEffect, useRef } from "react";

const motivationalQuotes = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { quote: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { quote: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" },
  { quote: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { quote: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
  { quote: "Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.", author: "Richard Feynman" },
  { quote: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert" },
];

function simpleSummarize(text: string): string {
  if (!text.trim()) return "";
  
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  if (sentences.length <= 3) {
    return text.trim();
  }
  
  const wordCounts = sentences.map(s => ({
    sentence: s.trim(),
    wordCount: s.trim().split(/\s+/).length
  }));
  
  wordCounts.sort((a, b) => b.wordCount - a.wordCount);
  
  const topSentences = wordCounts.slice(0, Math.min(3, Math.ceil(sentences.length / 3)));
  
  const originalOrder = topSentences.sort((a, b) => {
    return sentences.indexOf(a.sentence) - sentences.indexOf(b.sentence);
  });
  
  return originalOrder.map(s => s.sentence).join(". ") + ".";
}

export default function Tools() {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [summaryInput, setSummaryInput] = useState("");
  const [summaryOutput, setSummaryOutput] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  const [newTask, setNewTask] = useState("");
  
  const [currentQuote, setCurrentQuote] = useState(motivationalQuotes[0]);
  
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { data: tasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
    enabled: !!user,
  });

  const createTaskMutation = useMutation({
    mutationFn: async (title: string) => {
      return apiRequest("POST", "/api/tasks", { title });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setNewTask("");
      toast({ title: "Task added!", description: "Your task has been created." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add task.", variant: "destructive" });
    },
  });

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      return apiRequest("PUT", `/api/tasks/${id}`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task deleted" });
    },
  });

  const handleSummarize = () => {
    if (!summaryInput.trim()) {
      toast({ title: "Empty input", description: "Please enter some text to summarize.", variant: "destructive" });
      return;
    }
    
    setIsSummarizing(true);
    setTimeout(() => {
      const summary = simpleSummarize(summaryInput);
      setSummaryOutput(summary);
      setIsSummarizing(false);
    }, 800);
  };

  const getNewQuote = () => {
    const currentIndex = motivationalQuotes.indexOf(currentQuote);
    const nextIndex = (currentIndex + 1) % motivationalQuotes.length;
    setCurrentQuote(motivationalQuotes[nextIndex]);
  };

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev === 0) {
            if (timerMinutes === 0) {
              setIsTimerRunning(false);
              toast({ title: "Time's up!", description: "Great job! Take a break." });
              return 0;
            }
            setTimerMinutes((m) => m - 1);
            return 59;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timerMinutes, toast]);

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerMinutes(25);
    setTimerSeconds(0);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8" data-testid="page-tools">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Study Tools</h1>
          <p className="text-muted-foreground">
            Powerful tools to enhance your study sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                Text Summarizer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste your long text here to get a summary..."
                value={summaryInput}
                onChange={(e) => setSummaryInput(e.target.value)}
                className="min-h-[150px] bg-white/50 dark:bg-gray-900/50 border-white/30 resize-none"
                data-testid="input-summarize-text"
              />
              <Button
                onClick={handleSummarize}
                disabled={isSummarizing}
                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white"
                data-testid="button-summarize"
              >
                <FileText className="w-4 h-4 mr-2" />
                {isSummarizing ? "Summarizing..." : "Summarize Text"}
              </Button>
              {summaryOutput && (
                <div className="p-4 rounded-lg bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20">
                  <p className="text-sm font-medium mb-2">Summary:</p>
                  <p className="text-sm text-muted-foreground" data-testid="text-summary-output">
                    {summaryOutput}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4 text-white" />
                </div>
                Task Tracker
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user ? (
                <>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a new task..."
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && newTask.trim()) {
                          createTaskMutation.mutate(newTask);
                        }
                      }}
                      className="bg-white/50 dark:bg-gray-900/50 border-white/30"
                      data-testid="input-new-task"
                    />
                    <Button
                      onClick={() => newTask.trim() && createTaskMutation.mutate(newTask)}
                      disabled={createTaskMutation.isPending}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                      data-testid="button-add-task"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {tasksLoading ? (
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-12 bg-muted/50 rounded-lg animate-pulse" />
                      ))}
                    </div>
                  ) : tasks.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground">
                      <CheckSquare className="w-10 h-10 mx-auto mb-2 opacity-50" />
                      <p>No tasks yet. Add your first task above!</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      {tasks.map((task) => (
                        <div
                          key={task.id}
                          className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 group"
                          data-testid={`task-item-${task.id}`}
                        >
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={(checked) => {
                              toggleTaskMutation.mutate({ id: task.id, completed: !!checked });
                            }}
                            data-testid={`checkbox-task-${task.id}`}
                          />
                          <span className={`flex-1 text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                            {task.title}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => deleteTaskMutation.mutate(task.id)}
                            data-testid={`button-delete-task-${task.id}`}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <p>Please sign in to use the task tracker.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                Study Timer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <div className="text-6xl font-bold mb-6 font-mono" data-testid="text-timer">
                  {String(timerMinutes).padStart(2, "0")}:{String(timerSeconds).padStart(2, "0")}
                </div>
                <div className="flex justify-center gap-2">
                  <Button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                    data-testid="button-timer-toggle"
                  >
                    {isTimerRunning ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={resetTimer}
                    data-testid="button-timer-reset"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  25-minute focus session (Pomodoro Technique)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>
                Daily Motivation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 text-center">
                <Quote className="w-8 h-8 mx-auto mb-4 text-purple-400 opacity-50" />
                <p className="text-lg font-medium mb-3 italic" data-testid="text-quote">
                  "{currentQuote.quote}"
                </p>
                <p className="text-sm text-muted-foreground mb-4" data-testid="text-quote-author">
                  — {currentQuote.author}
                </p>
                <Button
                  variant="outline"
                  onClick={getNewQuote}
                  data-testid="button-new-quote"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  New Quote
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
