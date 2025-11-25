"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";
import Link from "next/link";

const DestinationPage = () => {
  const { name } = useParams();
  const queryName = String(name).toLowerCase();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const res = await fetch(
          `http://localhost:8088/api/destinations/search?name=${queryName}`
        );
        if (!res.ok) throw new Error("Failed to fetch destination");
        const data = await res.json();
        setDestination(data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [name]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#8B5E3C] text-lg font-semibold">Loading...</p>
      </div>
    );

  if (error || !destination)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-lg font-semibold">{error || "Destination not found"}</p>
      </div>
    );

  const renderDescription = (text) => {
    const sentences = text.split(". ").filter(Boolean);
    return sentences.map((sentence, idx) => (
      <p key={idx} className="text-[#5C4033] text-sm mb-2">
        {sentence}.
      </p>
    ));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fffaf5]">
      <Navbar />

      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-4xl mx-auto shadow-lg border border-[#8B5E3C]/20">
          <CardHeader className="bg-[#fffaf5] border-b border-[#8B5E3C]/30">
            <CardTitle className="text-2xl font-bold text-[#8B5E3C]">{destination.name}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Image on Left */}
              <div className="flex-shrink-0 md:w-1/2">
                <img
                  src={`/images/${destination.name.toLowerCase()}.jpg`}
                  alt={destination.name}
                  className="rounded-lg shadow-md w-full h-auto object-cover"
                  style={{ maxHeight: "400px" }}
                />
              </div>

              {/* Text on Right */}
              <div className="flex-1 flex flex-col justify-start text-[#8B5E3C]">
                <div className="flex flex-wrap gap-4 mb-4 font-medium">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5" />
                    <span>{destination.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-5 w-5" />
                    <span>{destination.country}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Travelers:</span>
                    <span>{destination.travelers}</span>
                  </div>
                </div>

                <div className="mb-4">{renderDescription(destination.description)}</div>

                {/* See Flights Button */}
                <button
                
                  className="mt-auto px-6 py-3 cursor-pointer bg-[#8B5E3C] text-white font-semibold rounded-lg hover:bg-[#a17151] transition-colors"
                >
                <Link href={`/flight/${destination.name}`}>
                  See Flights
                  </Link>
                </button>
              </div>

            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default DestinationPage;
