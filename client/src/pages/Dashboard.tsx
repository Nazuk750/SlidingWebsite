import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";
import { 
  BookOpen, 
  FileText, 
  CheckSquare, 
  Clock,
  ArrowRight,
  TrendingUp,
  Calendar,
  Star
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const dashboardCards = [
    {
      title: "My Notes",
      description: "Create and manage your study notes",
      icon: BookOpen,
      href: "/notes",
      color: "from-purple-500 to-purple-600",
      stat: "Start taking notes",
    },
    {
      title: "Summarizer",
      description: "Condense long texts into key points",
      icon: FileText,
      href: "/tools",
      color: "from-pink-500 to-pink-600",
      stat: "AI-powered tool",
    },
    {
      title: "To-Do Tasks",
      description: "Track your assignments and deadlines",
      icon: CheckSquare,
      href: "/tools",
      color: "from-blue-500 to-blue-600",
      stat: "Stay organized",
    },
    {
      title: "Study Timer",
      description: "Focus with timed study sessions",
      icon: Clock,
      href: "/tools",
      color: "from-orange-500 to-orange-600",
      stat: "Boost productivity",
    },
  ];

  const quickStats = [
    { icon: TrendingUp, label: "Study Streak", value: "7 days" },
    { icon: Calendar, label: "This Week", value: "12 hours" },
    { icon: Star, label: "Tasks Done", value: "24" },
  ];

  const recentActivity = [
    { type: "note", text: "Created notes for Biology Chapter 5", time: "2 hours ago" },
    { type: "task", text: "Completed Math Assignment", time: "5 hours ago" },
    { type: "study", text: "25-minute study session", time: "Yesterday" },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8" data-testid="page-dashboard">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Welcome back{user ? `, ${user.name}` : ""}!
          </h1>
          <p className="text-muted-foreground">
            Ready to make today productive? Here's your study dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {quickStats.map((stat, index) => (
            <Card 
              key={index} 
              className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30"
              data-testid={`card-stat-${index}`}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-semibold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardCards.map((card, index) => (
            <Link key={index} href={card.href}>
              <Card 
                className="group backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30 hover-elevate cursor-pointer h-full transition-all duration-300"
                data-testid={`card-dashboard-${card.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <card.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{card.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-purple-600 dark:text-purple-400">
                      {card.stat}
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    data-testid={`activity-item-${index}`}
                  >
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.text}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-white/30">
            <CardHeader>
              <CardTitle className="text-lg">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <p className="text-sm font-medium mb-1">Tip of the Day</p>
                  <p className="text-sm text-muted-foreground">
                    Try the Pomodoro technique: 25 minutes of focused work followed by a 5-minute break. 
                    Use our Study Timer to get started!
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                  <p className="text-sm font-medium mb-1">Did you know?</p>
                  <p className="text-sm text-muted-foreground">
                    Taking notes by hand can improve memory retention by up to 29% compared to typing.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
