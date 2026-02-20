
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  BrainCircuit, 
  Network, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';

const Home = () => {
  const apps = [
    {
      title: "Fee Management",
      description: "Comprehensive fee structure, collection, and reporting system.",
      icon: <GraduationCap className="h-10 w-10 text-blue-500" />,
      link: "/fee",
      color: "bg-blue-50 border-blue-200"
    },
    {
      title: "Connect AI",
      description: "AI-powered interactive learning and communication platform.",
      icon: <BrainCircuit className="h-10 w-10 text-purple-500" />,
      link: "/connect-ai",
      color: "bg-purple-50 border-purple-200"
    },
    {
      title: "Mind Map",
      description: "Visual thinking tool for brainstorming and organizing ideas.",
      icon: <Network className="h-10 w-10 text-green-500" />,
      link: "/mindmap",
      color: "bg-green-50 border-green-200"
    },
    {
      title: "Super Admin",
      description: "System administration and global settings management.",
      icon: <ShieldCheck className="h-10 w-10 text-orange-500" />,
      link: "/admin",
      color: "bg-orange-50 border-orange-200"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">EduExpertAI Suite</h1>
          <p className="text-xl text-gray-600">Select an application to get started</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {apps.map((app, index) => (
            <Link key={index} to={app.link} className="block group">
              <Card className={`h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${app.color} border-2`}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    {app.icon}
                  </div>
                  <div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {app.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600 mb-4">
                    {app.description}
                  </CardDescription>
                  <Button variant="ghost" className="group-hover:bg-white/50 w-full justify-between">
                    Launch Application
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
