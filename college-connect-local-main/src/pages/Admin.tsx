import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAdmin, getCurrentUser } from "@/lib/auth";
import { getServices, saveServices, Service } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, CheckCircle, XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

const Admin = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isAddMode, setIsAddMode] = useState(false);

  // Form state
  const [formData, setFormData] = useState<Partial<Service>>({
    type: "hospital",
    verified: true,
  });

  useEffect(() => {
    if (!isAdmin()) {
      toast.error("Access denied. Admin only.");
      navigate("/");
      return;
    }
    loadServices();
  }, [navigate]);

  const loadServices = () => {
    setServices(getServices());
  };

  const handleInputChange = (field: keyof Service, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (coord: "lat" | "lng", value: string) => {
    const numValue = parseFloat(value) || 0;
    setFormData((prev) => ({
      ...prev,
      location: {
        lat: coord === "lat" ? numValue : prev.location?.lat || 0,
        lng: coord === "lng" ? numValue : prev.location?.lng || 0,
      },
    }));
  };

  const resetForm = () => {
    setFormData({ type: "hospital", verified: true });
    setEditingService(null);
    setIsAddMode(false);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newService: Service = {
      id: `${formData.type?.charAt(0)}${Date.now()}`,
      type: formData.type as Service["type"],
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      location: formData.location || { lat: 26.76, lng: 88.39 },
      openingHours: formData.openingHours || "9:00 AM - 6:00 PM",
      verified: formData.verified || false,
    };

    const updatedServices = [...services, newService];
    saveServices(updatedServices);
    setServices(updatedServices);
    toast.success("Service added successfully");
    resetForm();
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData(service);
    setIsAddMode(false);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingService) return;

    const updatedServices = services.map((s) =>
      s.id === editingService.id ? { ...s, ...formData } as Service : s
    );

    saveServices(updatedServices);
    setServices(updatedServices);
    toast.success("Service updated successfully");
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    const updatedServices = services.filter((s) => s.id !== id);
    saveServices(updatedServices);
    setServices(updatedServices);
    toast.success("Service deleted successfully");
  };

  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-3xl">Admin Dashboard</CardTitle>
              <CardDescription>
                Welcome, {user?.name}. Manage all services from here.
              </CardDescription>
            </CardHeader>
          </Card>

          <Tabs defaultValue="list">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="list">All Services ({services.length})</TabsTrigger>
              <TabsTrigger value="manage">
                {isAddMode ? "Add Service" : editingService ? "Edit Service" : "Manage"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Service List</CardTitle>
                    <Button onClick={() => { setIsAddMode(true); resetForm(); }}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Service
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {services.map((service) => (
                          <TableRow key={service.id}>
                            <TableCell className="font-medium">{service.name}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="capitalize">
                                {service.type.replace("-", " ")}
                              </Badge>
                            </TableCell>
                            <TableCell>{service.phone}</TableCell>
                            <TableCell>
                              {service.verified ? (
                                <Badge variant="outline" className="gap-1 text-success border-success">
                                  <CheckCircle className="h-3 w-3" />
                                  Verified
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="gap-1 text-muted-foreground">
                                  <XCircle className="h-3 w-3" />
                                  Unverified
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEdit(service)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(service.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manage">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {isAddMode ? "Add New Service" : editingService ? "Edit Service" : "Select a service to edit"}
                  </CardTitle>
                  {(isAddMode || editingService) && (
                    <Button variant="ghost" onClick={resetForm}>Cancel</Button>
                  )}
                </CardHeader>
                <CardContent>
                  {(isAddMode || editingService) ? (
                    <form onSubmit={editingService ? handleUpdate : handleAdd} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Service Name *</Label>
                          <Input
                            id="name"
                            value={formData.name || ""}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="type">Type *</Label>
                          <Select
                            value={formData.type}
                            onValueChange={(value) => handleInputChange("type", value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="hospital">Hospital</SelectItem>
                              <SelectItem value="pharmacy">Pharmacy</SelectItem>
                              <SelectItem value="e-rickshaw">E-Rickshaw</SelectItem>
                              <SelectItem value="food">Food</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone || ""}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="hours">Opening Hours *</Label>
                          <Input
                            id="hours"
                            value={formData.openingHours || ""}
                            onChange={(e) => handleInputChange("openingHours", e.target.value)}
                            placeholder="e.g., 9:00 AM - 9:00 PM"
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="address">Address *</Label>
                          <Input
                            id="address"
                            value={formData.address || ""}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="lat">Latitude</Label>
                          <Input
                            id="lat"
                            type="number"
                            step="any"
                            value={formData.location?.lat || ""}
                            onChange={(e) => handleLocationChange("lat", e.target.value)}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="lng">Longitude</Label>
                          <Input
                            id="lng"
                            type="number"
                            step="any"
                            value={formData.location?.lng || ""}
                            onChange={(e) => handleLocationChange("lng", e.target.value)}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="verified">Verification Status</Label>
                          <Select
                            value={formData.verified ? "true" : "false"}
                            onValueChange={(value) => handleInputChange("verified", value === "true")}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="true">Verified</SelectItem>
                              <SelectItem value="false">Unverified</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button type="submit" className="flex-1">
                          {editingService ? "Update Service" : "Add Service"}
                        </Button>
                        <Button type="button" variant="outline" onClick={resetForm}>
                          Cancel
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">
                        Click "Add New Service" to create a service, or select one from the list to edit.
                      </p>
                      <Button onClick={() => { setIsAddMode(true); resetForm(); }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Service
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Admin;
