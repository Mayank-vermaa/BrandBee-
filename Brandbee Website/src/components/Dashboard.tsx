import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  IndianRupee, 
  Target, 
  BarChart3,
  Activity,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Eye,
  ArrowLeft
} from "lucide-react";

// Simplified mock data
const keyMetrics = [
  { title: "Monthly Revenue", value: "₹69,000", change: "+12%", icon: IndianRupee, trend: "up" },
  { title: "Total Leads", value: "164", change: "+8%", icon: Users, trend: "up" },
  { title: "Conversion Rate", value: "32.3%", change: "+2.1%", icon: Target, trend: "up" },
  { title: "Active Projects", value: "7", change: "3 completing", icon: Activity, trend: "neutral" },
];

const leadSources = [
  { name: "Website", leads: 45, conversions: 12, rate: 26.7 },
  { name: "WhatsApp", leads: 52, conversions: 18, rate: 34.6 },
  { name: "Social Media", leads: 38, conversions: 8, rate: 21.1 },
  { name: "Referrals", leads: 29, conversions: 15, rate: 51.7 },
];

const services = [
  { name: "Branding & Identity", progress: 85, status: "In Progress", description: "Logo design and brand guidelines" },
  { name: "Website Development", progress: 60, status: "In Progress", description: "Responsive website with CMS" },
  { name: "Digital Marketing", progress: 100, status: "Completed", description: "Social media strategy and campaigns" },
];

const tasks = [
  { id: 1, task: "Update website content", status: "completed", priority: "high", date: "Jan 15" },
  { id: 2, task: "Launch Instagram campaign", status: "in-progress", priority: "medium", date: "Jan 20" },
  { id: 3, task: "WhatsApp automation setup", status: "pending", priority: "high", date: "Jan 25" },
  { id: 4, task: "Q1 performance analysis", status: "pending", priority: "low", date: "Jan 30" },
];

interface DashboardProps {
  onClose?: () => void;
}

export function Dashboard({ onClose }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "leads", label: "Lead Tracker", icon: Users },
    { id: "services", label: "Service Progress", icon: Target },
    { id: "tasks", label: "Action Items", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex h-16 items-center px-4 lg:px-6 gap-4">
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">B</span>
            </div>
            <h1 className="text-xl font-bold">BrandBee Growth Dashboard</h1>
          </div>
          <div className="ml-auto">
            <Badge variant="secondary">MSME Pro</Badge>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 border-r bg-card min-h-screen">
          <div className="p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {tab.label}
                  </Button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 space-y-6">
          {activeTab === "overview" && (
            <>
              <div>
                <h2 className="text-3xl font-bold">Business Overview</h2>
                <p className="text-muted-foreground">Track your business growth and key metrics</p>
              </div>

              {/* Key Metrics */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {keyMetrics.map((metric, index) => {
                  const Icon = metric.icon;
                  return (
                    <Card key={index}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                        <Icon className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{metric.value}</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          {metric.trend === "up" ? (
                            <TrendingUp className="h-3 w-3 text-green-500" />
                          ) : metric.trend === "down" ? (
                            <TrendingDown className="h-3 w-3 text-red-500" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {metric.change}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Simple Revenue Chart Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue performance over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                      <p>Revenue Chart</p>
                      <p className="text-sm">Interactive chart will load here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "leads" && (
            <>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold">Lead Tracker</h2>
                  <p className="text-muted-foreground">Monitor and manage your leads effectively</p>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Lead
                </Button>
              </div>

              <div className="grid gap-4">
                {leadSources.map((source, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold">{source.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {source.leads} leads • {source.conversions} conversions
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{source.rate.toFixed(1)}%</div>
                          <p className="text-sm text-muted-foreground">Conversion Rate</p>
                        </div>
                      </div>
                      <Progress value={source.rate} className="h-2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {activeTab === "services" && (
            <>
              <div>
                <h2 className="text-3xl font-bold">Service Progress</h2>
                <p className="text-muted-foreground">Track the progress of your ongoing services</p>
              </div>

              <div className="grid gap-4">
                {services.map((service, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{service.name}</CardTitle>
                          <CardDescription>{service.description}</CardDescription>
                        </div>
                        <Badge variant={service.status === "Completed" ? "default" : "secondary"}>
                          {service.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">{service.progress}%</span>
                        </div>
                        <Progress value={service.progress} />
                        <div className="flex justify-end">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {activeTab === "tasks" && (
            <>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold">Action Items</h2>
                  <p className="text-muted-foreground">Tasks and recommendations for business growth</p>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Task
                </Button>
              </div>

              <div className="space-y-4">
                {tasks.map((task) => (
                  <Card key={task.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {task.status === "completed" ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : task.status === "in-progress" ? (
                            <Clock className="h-5 w-5 text-primary" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          )}
                          <div>
                            <h4 className={`font-medium ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}>
                              {task.task}
                            </h4>
                            <p className="text-sm text-muted-foreground">Due: {task.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={
                              task.priority === "high" ? "destructive" : 
                              task.priority === "medium" ? "secondary" : 
                              "outline"
                            }
                          >
                            {task.priority}
                          </Badge>
                          <Badge variant="outline">
                            {task.status.replace("-", " ")}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}