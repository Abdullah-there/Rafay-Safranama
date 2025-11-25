import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Calendar, Users } from "lucide-react";
import Link from "next/link";

const Destinations = () => {
  const allDestinations = [
    {
      id: 1,
      name: "Paris",
      country: "France",
      image: "/images/paris.jpg",
      description: "The City of Light offers iconic landmarks, world-class museums, and romantic ambiance.",
      rating: 4.9,
      travelers: 234,
    },
    {
      id: 2,
      name: "Rome",
      country: "Italy",
      image: "/images/rome.jpg",
      description: "Ancient history meets vibrant culture in this eternal city of art and architecture.",
      rating: 4.8,
      travelers: 187,
    },
    {
      id: 2,
      name: "Berlin",
      country: "Germany",
      image: "/images/berlin.jpg",
      description: "A dynamic city blending rich history with contemporary art and nightlife.",
      rating: 4.7,
      travelers: 156,
    },
    {
      id: 3,
      name: "Santorini",
      country: "Greece",
      image: "/images/santorini.jpg",
      description: "Stunning sunsets, white-washed buildings, and crystal-clear Mediterranean waters.",
      rating: 4.9,
      travelers: 198,
    },
    {
      id: 5,
      name: "Tokyo",
      country: "Japan",
      image: "/images/tokyo.jpg",
      description: "Where ancient traditions seamlessly blend with cutting-edge technology.",
      rating: 4.8,
      travelers: 223,
    },
    {
      id: 6,
      name: "Bali",
      country: "Indonesia",
      image: "/images/bali.jpg",
      description: "Tropical paradise with lush rice terraces, ancient temples, and pristine beaches.",
      rating: 4.9,
      travelers: 267,
    },
  ];

  const popularTripIdeas = [
    {
      title: "European Grand Tour",
      destinations: ["Paris", "Rome", "Berlin"],
      duration: "14 days",
      type: "Cultural",
      price: "$2,500",
    },
    {
      title: "Asian Adventure",
      destinations: ["Tokyo", "Bali"],
      duration: "10 days",
      type: "Adventure",
      price: "$2,200",
    },
    {
      title: "Mediterranean Escape",
      destinations: ["Santorini", "Rome"],
      duration: "7 days",
      type: "Relaxation",
      price: "$1,800",
    },
    {
      title: "City Hopper",
      destinations: ["Paris", "Berlin", "Rome"],
      duration: "12 days",
      type: "Urban",
      price: "$2,100",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-r to-accent py-16 bg-[#5a412e]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Discover Your Next Destination
              </h1>
              <p className="text-lg text-white">
                Explore handpicked destinations and curated trip ideas for your perfect adventure
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 space-y-16">
          {/* All Destinations */}
          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-[#8B5E3C]">All Destinations</h2>
              <p className="text-[#A67C52]">Browse through our collection of amazing travel spots</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allDestinations.map((destination) => (
                <Card key={destination.name} className="group overflow-hidden hover:shadow-xl transition-all">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={destination.image} 
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber text-amber" />
                      <span className="font-semibold text-sm text-[#8B5E3C]">{destination.rating}</span>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold mb-1 text-[#8B5E3C]">{destination.name}</h3>
                      <p className="text-sm flex items-center gap-1 text-[#A67C52]">
                        <MapPin className="h-3 w-3 text-[#A67C52]" />
                        {destination.country}
                      </p>
                    </div>
                    <p className="text-sm text-[#A67C52]">{destination.description}</p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm flex items-center gap-1 text-[#A67C52]">
                        <Users className="h-4 w-4 text-[#A67C52]" />
                        {destination.travelers} travelers
                      </span>
                      <Button size="sm">
                        <Link href={`/Destinations/explore/${destination.name.toLowerCase()}`}>
                        Explore
                        </Link>
                        </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Popular Trip Ideas */}
          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-[#8B5E3C]">Popular Trip Ideas</h2>
              <p className="text-[#A67C52]">Curated travel packages for your perfect journey</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {popularTripIdeas.map((trip, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-[#8B5E3C]">{trip.title}</h3>
                        <Badge variant="secondary" className="mb-3">{trip.type}</Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{trip.price}</p>
                        <p className="text-xs text-[#A67C52]">per person</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-[#A67C52]">
                        <MapPin className="h-4 w-4 text-[#A67C52]" />
                        <span>{trip.destinations.join(" → ")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#A67C52]">
                        <Calendar className="h-4 w-4 text-[#A67C52]" />
                        <span>{trip.duration}</span>
                      </div>
                    </div>
                    
                    <Button className="w-full">Select Trip</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Destinations;
