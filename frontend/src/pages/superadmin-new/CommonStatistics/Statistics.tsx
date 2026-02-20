import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCard {
  title?: any;
  value?: any | string;
  icon?: React.ReactNode;
  color?: any;
  trend?: any;
}

interface StatsGridProps {
  cards: StatCard[];
  loading?: boolean;
}

export const Statistics: React.FC<StatsGridProps> = ({ cards, loading }) => {
  if (loading) {
    return (
      <div className="overflow-x-auto pb-4 ">
        <div className="flex gap-6 min-w-fit">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <Card key={i} className="min-w-[280px] flex-shrink-0">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse" />
                  <div>
                    <div className="h-8 w-12 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-3 ">
      <div className="flex gap-6 min-w-fit">
        {cards.map((card, index) => (
          <Card key={index} className="min-w-[280px] flex-shrink-0">
            <CardContent className="p-3 ">
              <div className="flex gap-4 justify-between ">
                <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${card.color}`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-1xl font-bold text-black-900">
                    {typeof card.value === "number"
                      ? card.value.toLocaleString()
                      : card.value}
                  </div>
                  <div className="text-sm font-medium text-balck-600">
                    {card.title}
                  </div>
                </div>
                </div>
                 <div >
                <div className="text-xs">
                  {card.trend}
                </div>
              </div>
              </div>
             
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
