import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const INITIAL_DISTRICTS = [
  { id: 1, name: "Lucknow", code: "LKO", facilities: 45, population: "3.5M", status: "Active" },
  { id: 2, name: "Sitapur", code: "STP", facilities: 32, population: "4.5M", status: "Active" },
  { id: 3, name: "Hardoi", code: "HRD", facilities: 38, population: "4.1M", status: "Active" },
  { id: 4, name: "Agra", code: "AGR", facilities: 52, population: "4.4M", status: "Active" },
  { id: 5, name: "Kanpur", code: "KNP", facilities: 67, population: "4.6M", status: "Active" },
  { id: 6, name: "Prayagraj", code: "PRG", facilities: 48, population: "5.9M", status: "Active" },
];

const INITIAL_FACILITY_TYPES = [
  { id: 1, name: "CHC", fullName: "Community Health Centre", count: 85, level: "Secondary" },
  { id: 2, name: "PHC", fullName: "Primary Health Centre", count: 142, level: "Primary" },
  { id: 3, name: "DH", fullName: "District Hospital", count: 12, level: "Tertiary" },
  { id: 4, name: "Sub-Center", fullName: "Sub-Centre", count: 287, level: "Primary" },
];

export default function MasterModule() {
  const [districts, setDistricts] = useState(INITIAL_DISTRICTS);
  const [facilityTypes, setFacilityTypes] = useState(INITIAL_FACILITY_TYPES);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState("districts");

  const handleEditDistrict = (district: any) => {
    setEditingItem({ ...district, type: "district" });
  };

  const handleEditFacilityType = (facilityType: any) => {
    setEditingItem({ ...facilityType, type: "facilityType" });
  };

  const handleAddNew = () => {
    if (activeTab === "districts") {
      setEditingItem({ 
        id: districts.length + 1,
        name: "",
        code: "",
        facilities: 0,
        population: "",
        status: "Active",
        type: "district"
      });
    } else {
      setEditingItem({
        id: facilityTypes.length + 1,
        name: "",
        fullName: "",
        count: 0,
        level: "Primary",
        type: "facilityType"
      });
    }
    setIsAdding(true);
  };

  const handleSave = () => {
    if (editingItem?.type === "district") {
      if (isAdding) {
        setDistricts([...districts, editingItem]);
      } else {
        setDistricts(districts.map(d => d.id === editingItem.id ? editingItem : d));
      }
    } else {
      if (isAdding) {
        setFacilityTypes([...facilityTypes, editingItem]);
      } else {
        setFacilityTypes(facilityTypes.map(f => f.id === editingItem.id ? editingItem : f));
      }
    }
    setEditingItem(null);
    setIsAdding(false);
  };

  const handleDelete = (id: number, type: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      if (type === "district") {
        setDistricts(districts.filter(d => d.id !== id));
      } else {
        setFacilityTypes(facilityTypes.filter(f => f.id !== id));
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Master Module</h1>
        <p className="text-muted-foreground mt-1">Manage districts and facility types</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="districts">Districts</TabsTrigger>
          <TabsTrigger value="facilities">Facility Types</TabsTrigger>
        </TabsList>

        <TabsContent value="districts" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Districts</h2>
                <p className="text-sm text-muted-foreground mt-1">Manage target districts for campaigns</p>
              </div>
              <Button onClick={handleAddNew} data-testid="button-add-district">
                <span className="material-icons text-sm mr-1">add</span>
                Add District
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">District Name</TableHead>
                    <TableHead className="font-semibold">Code</TableHead>
                    <TableHead className="font-semibold">Facilities</TableHead>
                    <TableHead className="font-semibold">Population</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="text-center font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {districts.map((district) => (
                    <TableRow key={district.id} className="hover-elevate" data-testid={`row-district-${district.id}`}>
                      <TableCell className="font-medium">{district.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{district.code}</Badge>
                      </TableCell>
                      <TableCell>{district.facilities}</TableCell>
                      <TableCell>{district.population}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          {district.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex gap-2 justify-center">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditDistrict(district)}
                            data-testid={`button-edit-district-${district.id}`}
                          >
                            <span className="material-icons text-sm">edit</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(district.id, "district")}
                            data-testid={`button-delete-district-${district.id}`}
                          >
                            <span className="material-icons text-sm">delete</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="facilities" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Facility Types</h2>
                <p className="text-sm text-muted-foreground mt-1">Manage facility type definitions</p>
              </div>
              <Button onClick={handleAddNew} data-testid="button-add-facility-type">
                <span className="material-icons text-sm mr-1">add</span>
                Add Facility Type
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Short Name</TableHead>
                    <TableHead className="font-semibold">Full Name</TableHead>
                    <TableHead className="font-semibold">Count</TableHead>
                    <TableHead className="font-semibold">Level</TableHead>
                    <TableHead className="text-center font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {facilityTypes.map((facilityType) => (
                    <TableRow key={facilityType.id} className="hover-elevate" data-testid={`row-facility-${facilityType.id}`}>
                      <TableCell className="font-medium">{facilityType.name}</TableCell>
                      <TableCell>{facilityType.fullName}</TableCell>
                      <TableCell>{facilityType.count}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{facilityType.level}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex gap-2 justify-center">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditFacilityType(facilityType)}
                            data-testid={`button-edit-facility-${facilityType.id}`}
                          >
                            <span className="material-icons text-sm">edit</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(facilityType.id, "facilityType")}
                            data-testid={`button-delete-facility-${facilityType.id}`}
                          >
                            <span className="material-icons text-sm">delete</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!editingItem} onOpenChange={(open) => !open && (setEditingItem(null), setIsAdding(false))}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isAdding ? "Add" : "Edit"} {editingItem?.type === "district" ? "District" : "Facility Type"}
            </DialogTitle>
            <DialogDescription>
              {isAdding ? "Create a new" : "Update the"} {editingItem?.type === "district" ? "district" : "facility type"} details
            </DialogDescription>
          </DialogHeader>

          {editingItem?.type === "district" ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">District Name</label>
                <Input
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  data-testid="input-district-name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Code</label>
                <Input
                  value={editingItem.code}
                  onChange={(e) => setEditingItem({ ...editingItem, code: e.target.value })}
                  data-testid="input-district-code"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Facilities</label>
                  <Input
                    type="number"
                    value={editingItem.facilities}
                    onChange={(e) => setEditingItem({ ...editingItem, facilities: parseInt(e.target.value) })}
                    data-testid="input-district-facilities"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Population</label>
                  <Input
                    value={editingItem.population}
                    onChange={(e) => setEditingItem({ ...editingItem, population: e.target.value })}
                    data-testid="input-district-population"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Short Name</label>
                <Input
                  value={editingItem?.name || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  data-testid="input-facility-name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Full Name</label>
                <Input
                  value={editingItem?.fullName || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, fullName: e.target.value })}
                  data-testid="input-facility-fullname"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Count</label>
                  <Input
                    type="number"
                    value={editingItem?.count || 0}
                    onChange={(e) => setEditingItem({ ...editingItem, count: parseInt(e.target.value) })}
                    data-testid="input-facility-count"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Level</label>
                  <Input
                    value={editingItem?.level || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, level: e.target.value })}
                    data-testid="input-facility-level"
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => (setEditingItem(null), setIsAdding(false))}>
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              {isAdding ? "Add" : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
