import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DollarSign, Calendar, User, Building, Phone, Mail } from "lucide-react";

interface Deal {
  id: string;
  title: string;
  company: string;
  contact: string;
  value: number;
  probability: number;
  stage: "prospect" | "qualified" | "proposal" | "negotiation" | "closed";
  lastActivity: string;
  avatar?: string;
}

const mockDeals: Deal[] = [
  {
    id: "1",
    title: "Enterprise Software License",
    company: "TechCorp Inc.",
    contact: "Sarah Johnson",
    value: 125000,
    probability: 85,
    stage: "negotiation",
    lastActivity: "2024-01-15",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah"
  },
  {
    id: "2",
    title: "Cloud Migration Project",
    company: "Innovate Solutions",
    contact: "Michael Chen",
    value: 75000,
    probability: 60,
    stage: "proposal",
    lastActivity: "2024-01-14",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael"
  },
  {
    id: "3",
    title: "Marketing Automation Setup",
    company: "Startup Co.",
    contact: "Emily Rodriguez",
    value: 35000,
    probability: 40,
    stage: "qualified",
    lastActivity: "2024-01-13",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily"
  },
  {
    id: "4",
    title: "Data Analytics Platform",
    company: "Enterprise Corp",
    contact: "David Kim",
    value: 200000,
    probability: 90,
    stage: "negotiation",
    lastActivity: "2024-01-12",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david"
  },
  {
    id: "5",
    title: "Security Audit Service",
    company: "SecureBank",
    contact: "Lisa Wang",
    value: 45000,
    probability: 25,
    stage: "prospect",
    lastActivity: "2024-01-11",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa"
  }
];

const stages = [
  { key: "prospect", label: "Prospect", color: "bg-gray-100" },
  { key: "qualified", label: "Qualified", color: "bg-blue-100" },
  { key: "proposal", label: "Proposal", color: "bg-yellow-100" },
  { key: "negotiation", label: "Negotiation", color: "bg-orange-100" },
  { key: "closed", label: "Closed", color: "bg-green-100" }
];

interface SalesPipelineProps {
  compact?: boolean;
}

export function SalesPipeline({ compact = false }: SalesPipelineProps) {
  const [deals, setDeals] = useState<Deal[]>(mockDeals);

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData("text/plain", dealId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStage: string) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData("text/plain");
    
    setDeals(prevDeals =>
      prevDeals.map(deal =>
        deal.id === dealId
          ? { ...deal, stage: newStage as Deal["stage"] }
          : deal
      )
    );
  };

  const getDealsByStage = (stage: string) => {
    return deals.filter(deal => deal.stage === stage);
  };

  const getTotalValueByStage = (stage: string) => {
    return getDealsByStage(stage).reduce((sum, deal) => sum + deal.value, 0);
  };

  if (compact) {
    return (
      <div className="space-y-4">
        {stages.slice(0, 3).map((stage) => {
          const stageDeals = getDealsByStage(stage.key);
          const totalValue = getTotalValueByStage(stage.key);
          
          return (
            <div key={stage.key} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium">{stage.label}</h4>
                <p className="text-sm text-gray-600">{stageDeals.length} deals</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-600">${totalValue.toLocaleString()}</p>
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
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Sales Pipeline</h2>
        <p className="text-gray-600">Drag and drop deals between stages</p>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stages.map((stage) => {
          const stageDeals = getDealsByStage(stage.key);
          const totalValue = getTotalValueByStage(stage.key);
          
          return (
            <Card key={stage.key}>
              <CardContent className="p-4">
                <div className="text-center">
                  <h3 className="font-medium text-gray-900">{stage.label}</h3>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    ${totalValue.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">{stageDeals.length} deals</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 min-h-[600px]">
        {stages.map((stage) => (
          <div
            key={stage.key}
            className={`${stage.color} rounded-lg p-4 space-y-4`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage.key)}
          >
            <div className="text-center">
              <h3 className="font-semibold text-gray-800">{stage.label}</h3>
              <p className="text-sm text-gray-600">
                {getDealsByStage(stage.key).length} deals
              </p>
            </div>

            <div className="space-y-3">
              {getDealsByStage(stage.key).map((deal) => (
                <Card
                  key={deal.id}
                  className="cursor-move hover:shadow-md transition-shadow bg-white"
                  draggable
                  onDragStart={(e) => handleDragStart(e, deal.id)}
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm leading-tight">{deal.title}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {deal.probability}%
                        </Badge>
                      </div>

                      <div className="space-y-2 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <Building className="h-3 w-3" />
                          <span className="truncate">{deal.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-3 w-3" />
                          <span className="truncate">{deal.contact}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 text-green-600" />
                          <span className="font-semibold text-green-600 text-sm">
                            ${deal.value.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(deal.lastActivity).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex gap-1 pt-2">
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                          <Mail className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}