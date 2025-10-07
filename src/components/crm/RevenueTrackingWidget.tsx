import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Target, Calendar } from "lucide-react";

interface RevenueData {
  month: string;
  actual: number;
  projected: number;
  target: number;
}

const mockRevenueData: RevenueData[] = [
  { month: "Jan", actual: 125000, projected: 120000, target: 130000 },
  { month: "Feb", actual: 145000, projected: 140000, target: 150000 },
  { month: "Mar", actual: 135000, projected: 145000, target: 160000 },
  { month: "Apr", actual: 165000, projected: 160000, target: 170000 },
  { month: "May", actual: 155000, projected: 165000, target: 180000 },
  { month: "Jun", actual: 185000, projected: 175000, target: 190000 }
];

const salesReps = [
  { id: "all", name: "All Sales Reps" },
  { id: "sarah", name: "Sarah Johnson" },
  { id: "michael", name: "Michael Chen" },
  { id: "emily", name: "Emily Rodriguez" },
  { id: "david", name: "David Kim" }
];

export function RevenueTrackingWidget() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months");
  const [selectedRep, setSelectedRep] = useState("all");

  const currentMonth = mockRevenueData[mockRevenueData.length - 1];
  const previousMonth = mockRevenueData[mockRevenueData.length - 2];
  
  const totalActual = mockRevenueData.reduce((sum, data) => sum + data.actual, 0);
  const totalProjected = mockRevenueData.reduce((sum, data) => sum + data.projected, 0);
  const totalTarget = mockRevenueData.reduce((sum, data) => sum + data.target, 0);
  
  const actualVsProjected = ((totalActual - totalProjected) / totalProjected) * 100;
  const actualVsTarget = ((totalActual - totalTarget) / totalTarget) * 100;
  const monthOverMonth = ((currentMonth.actual - previousMonth.actual) / previousMonth.actual) * 100;

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Revenue Tracking</h2>
          <p className="text-gray-600">Monitor actual vs projected revenue performance</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="12months">Last 12 Months</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedRep} onValueChange={setSelectedRep}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {salesReps.map((rep) => (
                <SelectItem key={rep.id} value={rep.id}>
                  {rep.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Actual</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalActual.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="flex items-center mt-2">
              {monthOverMonth >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
              )}
              <span className={`text-sm ${monthOverMonth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(monthOverMonth).toFixed(1)}% from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Projected</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${totalProjected.toLocaleString()}
                </p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <div className="flex items-center mt-2">
              {actualVsProjected >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
              )}
              <span className={`text-sm ${actualVsProjected >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(actualVsProjected).toFixed(1)}% vs projected
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Target</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${totalTarget.toLocaleString()}
                </p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
            <div className="flex items-center mt-2">
              {actualVsTarget >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
              )}
              <span className={`text-sm ${actualVsTarget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(actualVsTarget).toFixed(1)}% vs target
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-orange-600">
                  ${currentMonth.actual.toLocaleString()}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
            <div className="flex items-center mt-2">
              <Badge variant={currentMonth.actual >= currentMonth.projected ? "default" : "secondary"}>
                {currentMonth.actual >= currentMonth.projected ? "On Track" : "Behind"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
          <CardDescription>Monthly comparison of actual vs projected revenue</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRevenueData.map((data, index) => {
              const maxValue = Math.max(data.actual, data.projected, data.target);
              const actualWidth = (data.actual / maxValue) * 100;
              const projectedWidth = (data.projected / maxValue) * 100;
              const targetWidth = (data.target / maxValue) * 100;

              return (
                <div key={data.month} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">{data.month}</span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-600">
                        Actual: ${data.actual.toLocaleString()}
                      </span>
                      <span className="text-blue-600">
                        Projected: ${data.projected.toLocaleString()}
                      </span>
                      <span className="text-purple-600">
                        Target: ${data.target.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-green-500 opacity-80 rounded-lg"
                      style={{ width: `${actualWidth}%` }}
                    />
                    <div
                      className="absolute top-1 left-0 h-6 bg-blue-500 opacity-60 rounded-lg"
                      style={{ width: `${projectedWidth}%` }}
                    />
                    <div
                      className="absolute top-2 left-0 h-4 bg-purple-500 opacity-40 rounded-lg"
                      style={{ width: `${targetWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Actual Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span>Projected Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>Target Revenue</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}