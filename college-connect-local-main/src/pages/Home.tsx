import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getServices, initializeServices, Service } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
import { Search, Hospital, Pill, Car, UtensilsCrossed } from "lucide-react";
import Navbar from "@/components/Navbar";

const categories = [
  { value: "all", label: "All Services", icon: null },
  { value: "hospital", label: "Hospitals", icon: Hospital },
  { value: "pharmacy", label: "Pharmacies", icon: Pill },
  { value: "e-rickshaw", label: "Transport", icon: Car },
  { value: "food", label: "Food", icon: UtensilsCrossed },
];

const Home = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    initializeServices();
    const allServices = getServices();
    setServices(allServices);
    setFilteredServices(allServices);
  }, []);

  useEffect(() => {
    let filtered = services;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((service) => service.type === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (service) =>
          service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredServices(filtered);
  }, [searchTerm, selectedCategory, services]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/10 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Find Local Support Services
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover nearby hospitals, pharmacies, transport, and food delivery services around your college
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search services by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b bg-card/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.value)}
                  className="gap-2"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {category.label}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-12">
        {filteredServices.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              No services found. Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredServices.length} {filteredServices.length === 1 ? "service" : "services"}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
