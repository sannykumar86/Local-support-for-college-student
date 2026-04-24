import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getServiceById, Service } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  MapPin,
  Clock,
  Navigation,
  ArrowLeft,
  Hospital,
  Pill,
  Car,
  UtensilsCrossed,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const typeIcons = {
  hospital: Hospital,
  pharmacy: Pill,
  "e-rickshaw": Car,
  food: UtensilsCrossed,
};

const typeColors = {
  hospital: "bg-destructive/10 text-destructive",
  pharmacy: "bg-success/10 text-success",
  "e-rickshaw": "bg-warning/10 text-warning",
  food: "bg-accent/10 text-accent",
};

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState<Service | null>(null);

  useEffect(() => {
    if (id) {
      const foundService = getServiceById(id);
      setService(foundService || null);
    }
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">Service not found</p>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const Icon = typeIcons[service.type];
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${service.location.lat},${service.location.lng}`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Link>
        </Button>

        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${typeColors[service.type]}`}>
                  <Icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <CardTitle className="text-3xl">{service.name}</CardTitle>
                    {service.verified && (
                      <Badge variant="outline" className="gap-1 text-success border-success">
                        <CheckCircle className="h-4 w-4" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <Badge variant="secondary" className="mt-2 capitalize">
                    {service.type.replace("-", " ")}
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">{service.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a
                      href={`tel:${service.phone}`}
                      className="text-primary hover:underline"
                    >
                      {service.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Opening Hours</p>
                    <p className="text-muted-foreground">{service.openingHours}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Button asChild className="flex-1 min-w-[200px]">
                  <a href={`tel:${service.phone}`}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </a>
                </Button>
                <Button asChild variant="outline" className="flex-1 min-w-[200px]">
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
