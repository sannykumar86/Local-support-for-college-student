import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Service } from "@/lib/data";
import { 
  Hospital, 
  Pill, 
  Car, 
  UtensilsCrossed, 
  Phone, 
  MapPin, 
  Clock,
  CheckCircle
} from "lucide-react";

const typeIcons = {
  hospital: Hospital,
  pharmacy: Pill,
  "e-rickshaw": Car,
  food: UtensilsCrossed,
};

const typeColors = {
  hospital: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  pharmacy: "bg-success/10 text-success hover:bg-success/20",
  "e-rickshaw": "bg-warning/10 text-warning hover:bg-warning/20",
  food: "bg-accent/10 text-accent hover:bg-accent/20",
};

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = typeIcons[service.type];

  return (
    <Link to={`/service/${service.id}`}>
      <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className={`p-2 rounded-lg ${typeColors[service.type]}`}>
              <Icon className="h-5 w-5" />
            </div>
            {service.verified && (
              <Badge variant="outline" className="gap-1 text-success border-success">
                <CheckCircle className="h-3 w-3" />
                Verified
              </Badge>
            )}
          </div>
          <CardTitle className="text-lg leading-tight">{service.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2">{service.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4 flex-shrink-0" />
            <span>{service.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span>{service.openingHours}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ServiceCard;
