"use client"

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Star, TrendingUp, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const Index = () => {
  const { toast } = useToast();

  const [tripForm, setTripForm] = useState({
    destination: "",
    experience: "",
    images: [] ,
  });

  const handleSubmitTrip = (e) => {
    e.preventDefault();
    toast({
      title: "Trip Entry Created!",
      description: "Your travel experience has been shared successfully.",
      duration: 5000,
    });
    setTripForm({ destination: "", experience: "", images: [] });
  };

  const dreamDestinations = [
    { name: "Paris", image: "/images/paris.jpg", country: "France", rating: 4.1 },
    { name: "Rome", image: "/images/rome.jpg", country: "Italy", rating: 4.9 },
    { name: "Berlin", image: "/images/berlin.jpg", country : "Germany", rating: 4.5 },
  ];

  const recentAdventures = [
    {
      user: "Sarah Johnson",
      destination: "Santorini",
      review: "The sunset views were absolutely breathtaking! The white buildings against the blue sea created a magical atmosphere.",
      rating: 5,
      date: "2 days ago",
    },
    {
      user: "Michael Chen",
      destination: "Tokyo",
      review: "Cherry blossoms in spring were a dream come true. The blend of traditional and modern culture is fascinating.",
      rating: 5,
      date: "5 days ago",
    },
    {
      user: "Emma Wilson",
      destination: "Bali",
      review: "Rice terraces and temples everywhere! The Balinese hospitality made this trip unforgettable.",
      rating: 5,
      date: "1 week ago",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-travel.jpg" alt="Travel hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/40" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Your Journey, Your Story
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white">
              Share your travel experiences and discover amazing destinations around the world
            </p>
            <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-all">
              <Link href={"/Destinations"}>
              Start Exploring
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-12 space-y-16">
        {/* Trip Entry Form */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-[#8B5E3C]">Share Your Adventure</h2>
            <p className="text-[#A67C52]">Create a new trip entry and inspire others</p>
          </div>
          
          <Card className="max-w-2xl mx-auto shadow-lg">
            <CardContent className="p-6">
              <form onSubmit={handleSubmitTrip} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination" className="text-[#8B5E3C]">Where did you go?</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-[#A67C52]" />
                    <Input
                      id="destination"
                      placeholder="e.g., Paris, France"
                      value={tripForm.destination}
                      onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })}
                      className="pl-10 placeholder-[#A67C52]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-[#8B5E3C]">Your Experience</Label>
                  <Textarea
                    id="experience"
                    placeholder="Share your travel story, tips, and memorable moments..."
                    value={tripForm.experience}
                    onChange={(e) => setTripForm({ ...tripForm, experience: e.target.value })}
                    rows={5}
                    className="placeholder-[#A67C52]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="images" className="text-[#8B5E3C]">Images (Optional)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="images"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => setTripForm({ ...tripForm, images: Array.from(e.target.files || []) })}
                    />
                    <ImageIcon className="h-5 w-5 text-[#A67C52]" />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-[#8B5E3C] text-white hover:bg-[#bb855c]">
                  Share Your Trip
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Explore Dream Destinations */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-[#8B5E3C]">Explore Dream Destinations</h2>
            <p className="text-[#A67C52]">Discover popular travel spots from our community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dreamDestinations.map((destination) => (
              <Card key={destination.name} className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber text-amber" />
                      <span className="font-semibold text-sm text-[#8B5E3C]">{destination.rating}</span>
                    </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#8B5E3C]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{destination.name}</h3>
                    <p className="text-white text-sm">{destination.country}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Adventures */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-[#8B5E3C]">Recent Adventures</h2>
            <p className="text-[#A67C52]">Fresh travel stories from our community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentAdventures.map((adventure, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg text-[#8B5E3C]">{adventure.user}</h3>
                      <p className="text-sm flex items-center gap-1 text-[#A67C52]">
                        <MapPin className="h-3 w-3 text-[#A67C52]" />
                        {adventure.destination}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: adventure.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#A67C52] text-amber" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#A67C52]">{adventure.review}</p>
                  <p className="text-xs text-[#A67C52]">{adventure.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Total Trips Stats */}
        <section className="bg-gradient-to-r to-accent rounded-2xl p-8 bg-[#573c27] text-white">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-90" />
                <h3 className="text-4xl font-bold mb-2">1,247</h3>
                <p className="text-white">Total Trips Completed</p>
              </div>
              <div>
                <MapPin className="h-12 w-12 mx-auto mb-3 opacity-90" />
                <h3 className="text-4xl font-bold mb-2">89</h3>
                <p className="text-white">Countries Visited</p>
              </div>
              <div>
                <Star className="h-12 w-12 mx-auto mb-3 opacity-90" />
                <h3 className="text-4xl font-bold mb-2">4.8</h3>
                <p className="text-white">Average Rating</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
