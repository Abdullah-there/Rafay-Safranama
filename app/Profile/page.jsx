"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, TrendingUp, Award, Camera, Mail, Edit } from "lucide-react";
import dynamic from "next/dynamic";
import { useUser } from "@clerk/nextjs";

// Dynamic imports of charts
const LineChartComponent = dynamic(() => import("@/components/LineChartComponent"), { ssr: false });
const BarChartComponent = dynamic(() => import("@/components/BarChartComponent"), { ssr: false });

const Profile = () => {
  const { user } = useUser();

  if (!user) {
      return <p>Loading ...</p>
    }

  console.log(user);

  const userProfile = {
    name: user.firstName,
    email: user.emailAddresses[0].emailAddress,
    joinDate: user.createdAt.toLocaleDateString(),
    totalTrips: 12,
    countries: 8,
    continents: 3,
  };

  const currentTravelPlan = {
    destination: "Iceland",
    startDate: "Dec 15, 2024",
    endDate: "Dec 22, 2024",
    status: "Confirmed",
    package: "Northern Lights Adventure",
  };

  const monthlyTravelData = [
    { month: "Jan", trips: 2 },
    { month: "Feb", trips: 1 },
    { month: "Mar", trips: 3 },
    { month: "Apr", trips: 1 },
    { month: "May", trips: 2 },
    { month: "Jun", trips: 3 },
  ];

  const destinationStats = [
    { destination: "Paris", visits: 3 },
    { destination: "Tokyo", visits: 2 },
    { destination: "Bali", visits: 2 },
    { destination: "Rome", visits: 2 },
    { destination: "Santorini", visits: 1 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 bg-secondary/20">
        {/* Profile Header */}
        <section className="bg-gradient-to-r to-accent py-12 bg-[#5a3d28]">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary-foreground">
              <AvatarFallback className="text-2xl font-bold bg-accent"><img src={user.imageUrl} alt="User profile"/></AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">{userProfile.name}</h1>
              <p className="text-white flex items-center gap-2 justify-center md:justify-start mb-2">
                <Mail className="h-4 w-4" />
                {userProfile.email}
              </p>
              <p className="text-sm text-white">Member since {userProfile.joinDate}</p>
            </div>
            <Button variant="secondary" className="gap-2">
              <Edit className="h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Camera className="h-8 w-8 mx-auto mb-2 text-[#5A3E2B]" />
                <h3 className="text-3xl font-bold mb-1 text-[#5A3E2B]">{userProfile.totalTrips}</h3>
                <p className="text-sm text-[#7E5A3E]">Total Trips</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-[#5A3E2B]" />
                <h3 className="text-3xl font-bold mb-1 text-[#5A3E2B]">{userProfile.countries}</h3>
                <p className="text-sm text-[#7E5A3E]">Countries Visited</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-[#5A3E2B]" />
                <h3 className="text-3xl font-bold mb-1 text-[#5A3E2B]">{userProfile.continents}</h3>
                <p className="text-sm text-[#7E5A3E]">Continents</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-[#5A3E2B]" />
                <h3 className="text-3xl font-bold mb-1 text-[#5A3E2B]">Gold</h3>
                <p className="text-sm text-[#7E5A3E]">Traveler Status</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Current Travel Plan */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#5A3E2B]">
                  <Calendar className="h-5 w-5" />
                  Current Travel Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentTravelPlan ? (
                  <>
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-bold text-lg mb-1 text-[#5A3E2B]">{currentTravelPlan.destination}</h3>
                        <p className="text-sm text-[#7E5A3E]">{currentTravelPlan.package}</p>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-[#7E5A3E]">Start Date:</span>
                          <span className="font-medium text-[#5A3E2B]">{currentTravelPlan.startDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#7E5A3E]">End Date:</span>
                          <span className="font-medium text-[#5A3E2B]">{currentTravelPlan.endDate}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#7E5A3E]">Status:</span>
                          <Badge className="bg-green-500 hover:bg-green-600">{currentTravelPlan.status}</Badge>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full">View Details</Button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <MapPin className="h-12 w-12 mx-auto mb-3 text-[#7E5A3E]" />
                    <p className="text-[#7E5A3E] mb-4">No upcoming trips</p>
                    <Button>Plan a Trip</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Travel Insights */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#5A3E2B]">Travel Activity (Last 6 Months)</CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChartComponent data={monthlyTravelData} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-[#5A3E2B]">Most Visited Destinations</CardTitle>
                </CardHeader>
                <CardContent>
                  <BarChartComponent data={destinationStats} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
