import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, Calendar, Clock, Plus, CheckCircle, AlertCircle } from "lucide-react";

interface Activity {
  id: string;
  type: "call" | "email" | "meeting";
  title: string;
  description: string;
  contact: string;
  company: string;
  status: "completed" | "upcoming" | "overdue";
  date: string;
  time: string;
  avatar?: string;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "call",
    title: "Follow-up call with TechCorp",
    description: "Discuss pricing and implementation timeline",
    contact: "Sarah Johnson",
    company: "TechCorp Inc.",
    status: "completed",
    date: "2024-01-15",
    time: "10:00 AM",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah"
  },
  {
    id: "2",
    type: "meeting",
    title: "Product Demo for Innovate Solutions",
    description: "Showcase cloud migration features",
    contact: "Michael Chen",
    company: "Innovate Solutions",
    status: "upcoming",
    date: "2024-01-16",
    time: "2:00 PM",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael"
  },
  {
    id: "3",
    type: "email",
    title: "Send proposal to Startup Co.",
    description: "Marketing automation package proposal",
    contact: "Emily Rodriguez",
    company: "Startup Co.",
    status: "overdue",
    date: "2024-01-14",
    time: "9:00 AM",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily"
  },
  {
    id: "4",
    type: "call",
    title: "Contract negotiation call",
    description: "Finalize terms for Enterprise Corp deal",
    contact: "David Kim",
    company: "Enterprise Corp",
    status: "upcoming",
    date: "2024-01-17",
    time: "11:00 AM",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david"
  },
  {
    id: "5",
    type: "meeting",
    title: "Initial consultation",
    description: "Security audit requirements discussion",
    contact: "Lisa Wang",
    company: "SecureBank",
    status: "completed",
    date: "2024-01-13",
    time: "3:00 PM",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa"
  }
];

const activityIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar
};

const statusColors = {
  completed: "bg-green-100 text-green-800",
  upcoming: "bg-blue-100 text-blue-800",
  overdue: "bg-red-100 text-red-800"
};

const statusIcons = {
  completed: CheckCircle,
  upcoming: Clock,
  overdue: AlertCircle
};

interface ActivityTimelineProps {
  compact?: boolean;
}

export function ActivityTimeline({ compact = false }: ActivityTimelineProps) {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newActivity, setNewActivity] = useState({
    type: "call" as Activity["type"],
    title: "",
    description: "",
    contact: "",
    company: "",
    date: "",
    time: ""
  });

  const sortedActivities = [...activities].sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateB.getTime() - dateA.getTime();
  });

  const handleAddActivity = () => {
    const activity: Activity = {
      id: Date.now().toString(),
      ...newActivity,
      status: new Date(`${newActivity.date} ${newActivity.time}`) > new Date() ? "upcoming" : "completed",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newActivity.contact.toLowerCase().replace(' ', '')}`
    };

    setActivities([...activities, activity]);
    setNewActivity({
      type: "call",
      title: "",
      description: "",
      contact: "",
      company: "",
      date: "",
      time: ""
    });
    setIsDialogOpen(false);
  };

  if (compact) {
    return (
      <div className="space-y-3">
        {sortedActivities.slice(0, 4).map((activity) => {
          const Icon = activityIcons[activity.type];
          const StatusIcon = statusIcons[activity.status];
          
          return (
            <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Icon className="h-4 w-4 text-gray-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.contact} • {activity.company}</p>
              </div>
              <div className="flex-shrink-0">
                <StatusIcon className={`h-4 w-4 ${
                  activity.status === 'completed' ? 'text-green-600' :
                  activity.status === 'upcoming' ? 'text-blue-600' : 'text-red-600'
                }`} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Activity Timeline</h2>
          <p className="text-gray-600">Track completed and upcoming sales activities</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Log Activity
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Log New Activity</DialogTitle>
              <DialogDescription>
                Record a new sales activity or schedule an upcoming one.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Activity Type</label>
                  <Select value={newActivity.type} onValueChange={(value: Activity["type"]) => 
                    setNewActivity({...newActivity, type: value})
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="call">Call</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="meeting">Meeting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Date</label>
                  <Input
                    type="date"
                    value={newActivity.date}
                    onChange={(e) => setNewActivity({...newActivity, date: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Time</label>
                  <Input
                    type="time"
                    value={newActivity.time}
                    onChange={(e) => setNewActivity({...newActivity, time: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Contact</label>
                  <Input
                    placeholder="Contact name"
                    value={newActivity.contact}
                    onChange={(e) => setNewActivity({...newActivity, contact: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Company</label>
                <Input
                  placeholder="Company name"
                  value={newActivity.company}
                  onChange={(e) => setNewActivity({...newActivity, company: e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  placeholder="Activity title"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  placeholder="Activity description"
                  value={newActivity.description}
                  onChange={(e) => setNewActivity({...newActivity, description: e.target.value})}
                />
              </div>

              <Button onClick={handleAddActivity} className="w-full">
                Log Activity
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">
                  {activities.filter(a => a.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-blue-600">
                  {activities.filter(a => a.status === 'upcoming').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">
                  {activities.filter(a => a.status === 'overdue').length}
                </p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
          <CardDescription>Chronological feed of sales activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sortedActivities.map((activity, index) => {
              const Icon = activityIcons[activity.type];
              const StatusIcon = statusIcons[activity.status];
              
              return (
                <div key={activity.id} className="flex gap-4">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center">
                      <Icon className="h-4 w-4 text-gray-600" />
                    </div>
                    {index < sortedActivities.length - 1 && (
                      <div className="w-px h-16 bg-gray-200 mt-2"></div>
                    )}
                  </div>

                  {/* Activity Content */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900">{activity.title}</h3>
                          <Badge className={statusColors[activity.status]}>
                            {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Avatar className="h-5 w-5">
                              <AvatarImage src={activity.avatar} alt={activity.contact} />
                              <AvatarFallback className="text-xs">
                                {activity.contact.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <span>{activity.contact}</span>
                          </div>
                          <span>•</span>
                          <span>{activity.company}</span>
                          <span>•</span>
                          <span>{new Date(activity.date).toLocaleDateString()} at {activity.time}</span>
                        </div>
                      </div>
                      <StatusIcon className={`h-5 w-5 ${
                        activity.status === 'completed' ? 'text-green-600' :
                        activity.status === 'upcoming' ? 'text-blue-600' : 'text-red-600'
                      }`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}