"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";

const page = () => {
    const { dest } = useParams();
    const queryDest = String(dest).toLowerCase();

    const [flight, setFlight] = useState(null);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState("");
    
      useEffect(() => {
        const fetchflight = async () => {
          try {
            const res = await fetch(
              `http://localhost:8088/api/flights/search?source=new%20york&destination=${queryDest}`
            );

            // const res = await fetch(
            //   `http://localhost:8088/api/bookings?customerName=Dawood&flightId=1&hotelId=1&checkInDate=anyDate&checkoutDate=anyDate`
            // @RequestParam String customerName,
            //                     @RequestParam Long flightId,
            //                     @RequestParam Long hotelId,
            //                     @RequestParam String checkInDate,
            //                     @RequestParam String checkOutDate
            // );

            if (!res.ok) throw new Error("Failed to fetch Flight");
            const data = await res.json();
            setFlight(data[0]);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        };
        fetchflight();
      }, [dest]);

      if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#8B5E3C] text-lg font-semibold">Loading...</p>
      </div>
    );

  if (error || !flight)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-lg font-semibold">{error || "Flight not found"}</p>
      </div>
    );

  return (
    
    <div className="flex flex-col min-h-screen bg-[#fffaf5]">
      <Navbar />

      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-4xl mx-auto shadow-lg border border-[#8B5E3C]/20">
          <CardHeader className="bg-[#fffaf5] border-b border-[#8B5E3C]/30">
            <CardTitle className="text-2xl font-bold text-[#8B5E3C]">{flight.source} to {flight.destination}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Image on Left */}
              <div className="flex-shrink-0 md:w-1/2">
                <img
                  src={`/images/${queryDest}.jpg`}
                  alt={flight.name}
                  className="rounded-lg shadow-md w-full h-auto object-cover"
                  style={{ maxHeight: "400px" }}
                />
              </div>

              {/* Text on Right */}
              <div className="flex-1 flex flex-col justify-start text-[#8B5E3C]">
                <div className="flex flex-wrap gap-4 mb-4 font-medium">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5" />
                    <span>{flight.price}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-5 w-5" />
                    <span>{flight.airline}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Travelers:</span>
                    <span>{flight.seatsAvailable}</span>
                  </div>
                </div>

                <div className="mb-4">
                  Deparrture Time : {flight.departureTime}
                </div>
                <div className="mb-4">
                  Arrival Time : {flight.arrivalTime}
                </div>
               
              </div>

            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}

export default page