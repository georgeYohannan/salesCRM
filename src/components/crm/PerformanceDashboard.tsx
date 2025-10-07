import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Target, Users, DollarSign, Award } from "lucide-react";

interface SalesRep {
  id: string;
  name: string;
  avatar: string;
  dealsWon: number;
  totalDeals: number;
  revenue: number;
  conversionRate: number;
  avgDealSize: number;
  target: number;
}

const mockSalesReps: SalesRep[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    dealsWon: 12,
    totalDeals: 18,
    revenue: 325000,
    conversionRate: 67,
    avgDealSize: 27083,
    target: 350000
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    dealsWon: 15,
    totalDeals: 22,
    revenue: 420000,
    conversionRate: 68,
    avgDealSize: 28000,
    target: 400000
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    dealsWon: 8,
    totalDeals: 15,
    revenue: 185000,
    conversionRate: 53,
    avgDealSize: 23125,
    target: 250000
  },
  {
    id: "4",
    name: "David Kim",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    dealsWon: 20,
    totalDeals: 28,
    revenue: 580000,
    conversionRate: 71,
    avgDealSize: 29000,
    target: 550000
  }
];

export function PerformanceDashboard() {
  const totalRevenue = mockSalesReps.reduce((sum, rep) => sum + rep.revenue, 0);
  const totalDeals = mockSalesReps.reduce((sum, rep) => sum + rep.totalDeals, 0);
  const totalDealsWon = mockSalesReps.reduce((sum, rep) => sum + rep.dealsWon, 0);
  const overallConversionRate = (totalDealsWon / totalDeals) * 100;
  const avgDealSize = totalRevenue / totalDealsWon;
  const totalTarget = mockSalesReps.reduce((sum, rep) => sum + rep.target, 0);
  const targetAchievement = (totalRevenue / totalTarget) * 100;

  const topPerformer = mockSalesReps.reduce((top, rep) => 
    rep.revenue > top.revenue ? rep : top
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Performance Dashboard</h2>
        <p className="text-gray-600">Key metrics and individual sales rep performance</p>
      </div>

      {/* Overall Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="flex items-center mt-2">
              {targetAchievement >= 100 ? (
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
              )}
              <span className={`text-sm ${targetAchievement >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                {targetAchievement.toFixed(1)}% of target
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                <p className="text-2xl font-bold text-blue-600">
                  {overallConversionRate.toFixed(1)}%
                </p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <div className="flex items-center mt-2">
              <Badge variant={overallConversionRate >= 60 ? "default" : "secondary"}>
                {overallConversionRate >= 60 ? "Excellent" : "Good"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Deal Size</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${avgDealSize.toLocaleString()}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">
                {totalDealsWon} deals closed
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Top Performer</p>
                <p className="text-lg font-bold text-orange-600">
                  {topPerformer.name}
                </p>
              </div>
              <Award className="h-8 w-8 text-orange-600" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">
                ${topPerformer.revenue.toLocaleString()} revenue
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Individual Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Individual Sales Rep Performance</CardTitle>
          <CardDescription>Detailed breakdown of each team member's performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {mockSalesReps.map((rep) => {
              const targetProgress = (rep.revenue / rep.target) * 100;
              const isOverTarget = targetProgress >= 100;
              
              return (
                <div key={rep.id} className="border rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={rep.avatar} alt={rep.name} />
                        <AvatarFallback>{rep.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{rep.name}</h3>
                        <p className="text-sm text-gray-600">Sales Representative</p>
                      </div>
                    </div>
                    <Badge variant={isOverTarget ? "default" : "secondary"}>
                      {isOverTarget ? "Exceeding Target" : "On Track"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Revenue</p>
                      <p className="text-xl font-bold text-green-600">
                        ${rep.revenue.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Deals Won</p>
                      <p className="text-xl font-bold text-blue-600">
                        {rep.dealsWon}/{rep.totalDeals}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Conversion Rate</p>
                      <p className="text-xl font-bold text-purple-600">
                        {rep.conversionRate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Avg Deal Size</p>
                      <p className="text-xl font-bold text-orange-600">
                        ${rep.avgDealSize.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Target Progress</span>
                      <span className={isOverTarget ? 'text-green-600' : 'text-gray-600'}>
                        ${rep.revenue.toLocaleString()} / ${rep.target.toLocaleString()}
                      </span>
                    </div>
                    <Progress 
                      value={Math.min(targetProgress, 100)} 
                      className="h-2"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>0%</span>
                      <span className={isOverTarget ? 'text-green-600 font-medium' : ''}>
                        {targetProgress.toFixed(1)}%
                      </span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Team Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Team Performance Comparison</CardTitle>
          <CardDescription>Revenue comparison across all team members</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockSalesReps
              .sort((a, b) => b.revenue - a.revenue)
              .map((rep, index) => {
                const maxRevenue = Math.max(...mockSalesReps.map(r => r.revenue));
                const width = (rep.revenue / maxRevenue) * 100;
                
                return (
                  <div key={rep.id} className="flex items-center gap-4">
                    <div className="w-4 text-sm font-medium text-gray-600">
                      #{index + 1}
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={rep.avatar} alt={rep.name} />
                      <AvatarFallback className="text-xs">
                        {rep.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium">{rep.name}</span>
                        <span className="text-sm font-semibold text-green-600">
                          ${rep.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${width}%` }}
                        />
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