import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Plus, Search, Edit, Trash2, Building2, User, Car, Sparkles } from 'lucide-react';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './Table';
import { toast } from 'sonner@2.0.3';
import type { Mobil } from '../lib/data';

interface ManajemenMobilProps {
  mobils: Mobil[];
  setMobils: (mobils: Mobil[]) => void;
}

export function ManajemenMobil({ mobils, setMobils }: ManajemenMobilProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingMobil, setEditingMobil] = useState<Mobil | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Form state
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    plateNumber: '',
    pricePerDay: '',
    status: 'available' as 'available' | 'rented' | 'maintenance',
    ownerType: 'rental' as 'rental' | 'mitra',
    ownerName: 'Rental Sejahtera',
    image: ''
  });

  const filteredMobils = mobils.filter((mobil) =>
    `${mobil.brand} ${mobil.model} ${mobil.plateNumber} ${mobil.ownerName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const rentalCars = filteredMobils.filter(m => m.ownerType === 'rental');
  const mitraCars = filteredMobils.filter(m => m.ownerType === 'mitra');

  // Sorting function
  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const sortMobils = (mobilList: Mobil[]) => {
    if (!sortBy) return mobilList;

    return [...mobilList].sort((a, b) => {
      let aValue: any = a[sortBy as keyof Mobil];
      let bValue: any = b[sortBy as keyof Mobil];

      // Handle nested properties
      if (sortBy === 'name') {
        aValue = `${a.brand} ${a.model}`;
        bValue = `${b.brand} ${b.model}`;
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortOrder === 'asc'
        ? aValue - bValue
        : bValue - aValue;
    });
  };

  const handleAddMobil = () => {
    if (!formData.brand || !formData.model || !formData.plateNumber || !formData.pricePerDay) {
      toast.error('Mohon lengkapi semua data');
      return;
    }

    const newMobil: Mobil = {
      id: Math.max(...mobils.map(m => m.id), 0) + 1,
      brand: formData.brand,
      model: formData.model,
      year: formData.year,
      plateNumber: formData.plateNumber,
      status: formData.status,
      pricePerDay: parseInt(formData.pricePerDay),
      image: formData.image || 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400',
      ownerType: formData.ownerType,
      ownerName: formData.ownerName
    };

    setMobils([...mobils, newMobil]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success('Mobil berhasil ditambahkan');
  };

  const handleEditMobil = () => {
    if (!editingMobil || !formData.brand || !formData.model || !formData.plateNumber || !formData.pricePerDay) {
      toast.error('Mohon lengkapi semua data');
      return;
    }

    const updatedMobils = mobils.map(m =>
      m.id === editingMobil.id
        ? {
            ...m,
            brand: formData.brand,
            model: formData.model,
            year: formData.year,
            plateNumber: formData.plateNumber,
            status: formData.status,
            pricePerDay: parseInt(formData.pricePerDay),
            ownerType: formData.ownerType,
            ownerName: formData.ownerName,
            image: formData.image || m.image
          }
        : m
    );

    setMobils(updatedMobils);
    setIsEditDialogOpen(false);
    setEditingMobil(null);
    resetForm();
    toast.success('Mobil berhasil diupdate');
  };

  const handleDeleteMobil = (id: number) => {
    const mobilToDelete = mobils.find(m => m.id === id);
    
    // Check if car is currently rented
    if (mobilToDelete && mobilToDelete.status === 'rented') {
      toast.error('Tidak dapat menghapus mobil yang sedang disewa');
      return;
    }
    
    setMobils(mobils.filter(m => m.id !== id));
    toast.success('Mobil berhasil dihapus');
  };

  const openEditDialog = (mobil: Mobil) => {
    setEditingMobil(mobil);
    setFormData({
      brand: mobil.brand,
      model: mobil.model,
      year: mobil.year,
      plateNumber: mobil.plateNumber,
      pricePerDay: mobil.pricePerDay.toString(),
      status: mobil.status,
      ownerType: mobil.ownerType,
      ownerName: mobil.ownerName,
      image: mobil.image
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      plateNumber: '',
      pricePerDay: '',
      status: 'available',
      ownerType: 'rental',
      ownerName: 'Rental Sejahtera',
      image: ''
    });
  };

  const getStatusBadge = (status: Mobil['status']) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-700 border-green-200">Tersedia</Badge>;
      case 'rented':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">Disewa</Badge>;
      case 'maintenance':
        return <Badge className="bg-orange-100 text-orange-700 border-orange-200">Maintenance</Badge>;
    }
  };

  const availableCount = mobils.filter(m => m.status === 'available').length;
  const rentedCount = mobils.filter(m => m.status === 'rented').length;

  return (
    <div className="space-y-6 lg:space-y-8 pb-6">
      {/* Header Banner with Car Showroom Image */}
      <div className="relative overflow-hidden rounded-2xl shadow-xl" style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}>
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1692406069831-0bb7ea297645?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzaG93cm9vbXxlbnwxfHx8fDE3NjYzOTgwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Car Showroom"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative p-6 lg:p-8">
          <div className="flex items-center gap-2 mb-2">
            <Car className="w-6 h-6 text-cyan-200" />
            <h2 className="text-white text-xl lg:text-2xl font-bold">Manajemen Mobil</h2>
          </div>
          <p className="text-cyan-100 text-sm lg:text-base mb-4">
            Kelola Inventaris Kendaraan Rental
          </p>
          
          {/* Stats Mini */}
          <div className="grid grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 lg:p-4 border border-white/30 hover:bg-white/30 transition-all animate-in slide-in-from-bottom duration-300">
              <p className="text-cyan-100 text-xs lg:text-sm mb-1">Total Mobil</p>
              <p className="text-white text-lg lg:text-2xl font-bold">{mobils.length}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 lg:p-4 border border-white/30 hover:bg-white/30 transition-all animate-in slide-in-from-bottom duration-300" style={{ animationDelay: '100ms' }}>
              <p className="text-cyan-100 text-xs lg:text-sm mb-1">Tersedia</p>
              <p className="text-white text-lg lg:text-2xl font-bold">{availableCount}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 lg:p-4 border border-white/30 hover:bg-white/30 transition-all animate-in slide-in-from-bottom duration-300" style={{ animationDelay: '200ms' }}>
              <p className="text-cyan-100 text-xs lg:text-sm mb-1">Disewa</p>
              <p className="text-white text-lg lg:text-2xl font-bold">{rentedCount}</p>
            </div>
            <div className="hidden lg:block bg-white/20 backdrop-blur-sm rounded-xl p-3 lg:p-4 border border-white/30 hover:bg-white/30 transition-all animate-in slide-in-from-bottom duration-300" style={{ animationDelay: '300ms' }}>
              <p className="text-cyan-100 text-xs lg:text-sm mb-1">Rental</p>
              <p className="text-white text-lg lg:text-2xl font-bold">{rentalCars.length}</p>
            </div>
            <div className="hidden lg:block bg-white/20 backdrop-blur-sm rounded-xl p-3 lg:p-4 border border-white/30 hover:bg-white/30 transition-all animate-in slide-in-from-bottom duration-300" style={{ animationDelay: '400ms' }}>
              <p className="text-cyan-100 text-xs lg:text-sm mb-1">Mitra</p>
              <p className="text-white text-lg lg:text-2xl font-bold">{mitraCars.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Add */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Cari mobil..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-12 border-2 focus:border-cyan-500"
          />
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          setIsAddDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button size="lg" className="h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg transition-shadow">
              <Plus className="size-5 mr-2" />
              <span className="hidden sm:inline">Tambah Mobil</span>
              <span className="sm:hidden">Tambah</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-500" />
                Tambah Mobil Baru
              </DialogTitle>
              <DialogDescription>Tambahkan mobil baru ke inventaris</DialogDescription>
            </DialogHeader>
            <MobilForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleAddMobil}
              submitLabel="Simpan"
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        setIsEditDialogOpen(open);
        if (!open) {
          setEditingMobil(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5 text-cyan-500" />
              Edit Mobil
            </DialogTitle>
            <DialogDescription>Update informasi mobil</DialogDescription>
          </DialogHeader>
          <MobilForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleEditMobil}
            submitLabel="Update"
          />
        </DialogContent>
      </Dialog>

      {/* Tabs with Gradient */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-cyan-50 to-blue-50 p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
            Semua ({filteredMobils.length})
          </TabsTrigger>
          <TabsTrigger value="rental" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
            Rental ({rentalCars.length})
          </TabsTrigger>
          <TabsTrigger value="mitra" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
            Mitra ({mitraCars.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          {/* Desktop Table View */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'name' ? sortOrder : null}
                    onSort={() => handleSort('name')}
                  >
                    Mobil
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'plateNumber' ? sortOrder : null}
                    onSort={() => handleSort('plateNumber')}
                  >
                    Plat Nomor
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'pricePerDay' ? sortOrder : null}
                    onSort={() => handleSort('pricePerDay')}
                  >
                    Harga/Hari
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'status' ? sortOrder : null}
                    onSort={() => handleSort('status')}
                  >
                    Status
                  </TableHead>
                  <TableHead>Kepemilikan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortMobils(filteredMobils).map((mobil) => (
                  <TableRow key={mobil.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={mobil.image}
                          alt={`${mobil.brand} ${mobil.model}`}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            {mobil.brand} {mobil.model}
                          </p>
                          <p className="text-sm text-gray-500">Tahun {mobil.year}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{mobil.plateNumber}</TableCell>
                    <TableCell className="text-cyan-600 font-semibold">
                      Rp {mobil.pricePerDay.toLocaleString('id-ID')}
                    </TableCell>
                    <TableCell>{getStatusBadge(mobil.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {mobil.ownerType === 'rental' ? (
                          <Building2 className="w-4 h-4 text-blue-600" />
                        ) : (
                          <User className="w-4 h-4 text-purple-600" />
                        )}
                        <span className="text-sm text-gray-700">{mobil.ownerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-cyan-200 text-cyan-600 hover:bg-cyan-50" 
                          onClick={() => openEditDialog(mobil)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => handleDeleteMobil(mobil.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden grid grid-cols-1 gap-4">
            {filteredMobils.map((mobil, index) => (
              <div key={mobil.id} className="animate-in slide-in-from-bottom duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                <MobilCard
                  mobil={mobil}
                  getStatusBadge={getStatusBadge}
                  onEdit={() => openEditDialog(mobil)}
                  onDelete={() => handleDeleteMobil(mobil.id)}
                />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rental" className="mt-4">
          {/* Desktop Table View */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'name' ? sortOrder : null}
                    onSort={() => handleSort('name')}
                  >
                    Mobil
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'plateNumber' ? sortOrder : null}
                    onSort={() => handleSort('plateNumber')}
                  >
                    Plat Nomor
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'pricePerDay' ? sortOrder : null}
                    onSort={() => handleSort('pricePerDay')}
                  >
                    Harga/Hari
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'status' ? sortOrder : null}
                    onSort={() => handleSort('status')}
                  >
                    Status
                  </TableHead>
                  <TableHead>Kepemilikan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortMobils(rentalCars).map((mobil) => (
                  <TableRow key={mobil.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={mobil.image}
                          alt={`${mobil.brand} ${mobil.model}`}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            {mobil.brand} {mobil.model}
                          </p>
                          <p className="text-sm text-gray-500">Tahun {mobil.year}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{mobil.plateNumber}</TableCell>
                    <TableCell className="text-cyan-600 font-semibold">
                      Rp {mobil.pricePerDay.toLocaleString('id-ID')}
                    </TableCell>
                    <TableCell>{getStatusBadge(mobil.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {mobil.ownerType === 'rental' ? (
                          <Building2 className="w-4 h-4 text-blue-600" />
                        ) : (
                          <User className="w-4 h-4 text-purple-600" />
                        )}
                        <span className="text-sm text-gray-700">{mobil.ownerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-cyan-200 text-cyan-600 hover:bg-cyan-50" 
                          onClick={() => openEditDialog(mobil)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => handleDeleteMobil(mobil.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden grid grid-cols-1 gap-4">
            {rentalCars.map((mobil, index) => (
              <div key={mobil.id} className="animate-in slide-in-from-bottom duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                <MobilCard
                  mobil={mobil}
                  getStatusBadge={getStatusBadge}
                  onEdit={() => openEditDialog(mobil)}
                  onDelete={() => handleDeleteMobil(mobil.id)}
                />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mitra" className="mt-4">
          {/* Desktop Table View */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'name' ? sortOrder : null}
                    onSort={() => handleSort('name')}
                  >
                    Mobil
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'plateNumber' ? sortOrder : null}
                    onSort={() => handleSort('plateNumber')}
                  >
                    Plat Nomor
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'pricePerDay' ? sortOrder : null}
                    onSort={() => handleSort('pricePerDay')}
                  >
                    Harga/Hari
                  </TableHead>
                  <TableHead 
                    sortable 
                    sorted={sortBy === 'status' ? sortOrder : null}
                    onSort={() => handleSort('status')}
                  >
                    Status
                  </TableHead>
                  <TableHead>Kepemilikan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortMobils(mitraCars).map((mobil) => (
                  <TableRow key={mobil.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={mobil.image}
                          alt={`${mobil.brand} ${mobil.model}`}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            {mobil.brand} {mobil.model}
                          </p>
                          <p className="text-sm text-gray-500">Tahun {mobil.year}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{mobil.plateNumber}</TableCell>
                    <TableCell className="text-cyan-600 font-semibold">
                      Rp {mobil.pricePerDay.toLocaleString('id-ID')}
                    </TableCell>
                    <TableCell>{getStatusBadge(mobil.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {mobil.ownerType === 'rental' ? (
                          <Building2 className="w-4 h-4 text-blue-600" />
                        ) : (
                          <User className="w-4 h-4 text-purple-600" />
                        )}
                        <span className="text-sm text-gray-700">{mobil.ownerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-cyan-200 text-cyan-600 hover:bg-cyan-50" 
                          onClick={() => openEditDialog(mobil)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => handleDeleteMobil(mobil.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden grid grid-cols-1 gap-4">
            {mitraCars.map((mobil, index) => (
              <div key={mobil.id} className="animate-in slide-in-from-bottom duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                <MobilCard
                  mobil={mobil}
                  getStatusBadge={getStatusBadge}
                  onEdit={() => openEditDialog(mobil)}
                  onDelete={() => handleDeleteMobil(mobil.id)}
                />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MobilForm({
  formData,
  setFormData,
  onSubmit,
  submitLabel
}: {
  formData: any;
  setFormData: (data: any) => void;
  onSubmit: () => void;
  submitLabel: string;
}) {
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="ownerType">Kepemilikan</Label>
        <Select
          value={formData.ownerType}
          onValueChange={(value: 'rental' | 'mitra') => {
            setFormData({
              ...formData,
              ownerType: value,
              ownerName: value === 'rental' ? 'Rental Sejahtera' : 'PT Sejahtera Motor'
            });
          }}
        >
          <SelectTrigger id="ownerType">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rental">Milik Rental</SelectItem>
            <SelectItem value="mitra">Milik Mitra</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {formData.ownerType === 'mitra' && (
        <div className="space-y-2">
          <Label htmlFor="mitra">Pilih Mitra</Label>
          <Select
            value={formData.ownerName}
            onValueChange={(value) => setFormData({ ...formData, ownerName: value })}
          >
            <SelectTrigger id="mitra">
              <SelectValue placeholder="Pilih mitra" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PT Sejahtera Motor">PT Sejahtera Motor</SelectItem>
              <SelectItem value="CV Jaya Transport">CV Jaya Transport</SelectItem>
              <SelectItem value="PT Maju Bersama">PT Maju Bersama</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="brand">Merek</Label>
        <Input
          id="brand"
          placeholder="Toyota"
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="model">Model</Label>
        <Input
          id="model"
          placeholder="Avanza"
          value={formData.model}
          onChange={(e) => setFormData({ ...formData, model: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="year">Tahun</Label>
        <Input
          id="year"
          type="number"
          placeholder="2023"
          value={formData.year}
          onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="plate">Nomor Plat</Label>
        <Input
          id="plate"
          placeholder="B 1234 XYZ"
          value={formData.plateNumber}
          onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">Harga per Hari (Rp)</Label>
        <Input
          id="price"
          type="number"
          placeholder="350000"
          value={formData.pricePerDay}
          onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value: 'available' | 'rented' | 'maintenance') =>
            setFormData({ ...formData, status: value })
          }
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Pilih status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="available">Tersedia</SelectItem>
            <SelectItem value="rented">Disewa</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="imageUrl">URL Foto Mobil</Label>
        <Input
          id="imageUrl"
          type="url"
          placeholder="https://i.pinimg.com/...jpg"
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        />
        <p className="text-xs text-gray-500">Paste URL foto dari Pinterest, Unsplash, atau sumber lain</p>
        {formData.image && (
          <div className="mt-2">
            <p className="text-xs text-gray-600 mb-1">Preview:</p>
            <img 
              src={formData.image} 
              alt="Preview" 
              className="w-full h-32 object-cover rounded-lg border"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400';
              }}
            />
          </div>
        )}
      </div>
      
      <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg transition-all" onClick={onSubmit}>
        {submitLabel}
      </Button>
    </div>
  );
}

function MobilCard({
  mobil,
  getStatusBadge,
  onEdit,
  onDelete
}: {
  mobil: Mobil;
  getStatusBadge: (status: Mobil['status']) => JSX.Element;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <img
            src={mobil.image}
            alt={`${mobil.brand} ${mobil.model}`}
            className="w-24 h-20 object-cover rounded-lg shadow-md"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-gray-900 font-semibold">
                {mobil.brand} {mobil.model}
              </h3>
              {getStatusBadge(mobil.status)}
            </div>
            <p className="text-sm text-gray-500 mb-1 font-medium">{mobil.plateNumber}</p>
            <div className="flex items-center gap-1 mb-1">
              {mobil.ownerType === 'rental' ? (
                <Building2 className="size-3 text-blue-600" />
              ) : (
                <User className="size-3 text-purple-600" />
              )}
              <p className="text-xs text-gray-600">{mobil.ownerName}</p>
            </div>
            <p className="text-sm text-gray-500">Tahun {mobil.year}</p>
            <p className="text-cyan-600 font-bold mt-1">
              Rp {mobil.pricePerDay.toLocaleString('id-ID')}/hari
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 border-cyan-200 text-cyan-600 hover:bg-cyan-50" onClick={onEdit}>
            <Edit className="size-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
            onClick={onDelete}
          >
            <Trash2 className="size-4 mr-1" />
            Hapus
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}