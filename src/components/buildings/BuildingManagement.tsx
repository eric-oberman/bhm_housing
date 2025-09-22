import React, { useState } from 'react';
import { Card, Badge, Button, Modal } from '../ui';

interface Room {
  id: string;
  number: string;
  type: 'single' | 'double' | 'triple' | 'suite';
  capacity: number;
  occupancy: number;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  amenities: string[];
  rent: number;
  residents?: string[];
}

interface Building {
  id: string;
  name: string;
  address: string;
  type: 'traditional' | 'suite-style' | 'apartment';
  totalRooms: number;
  availableRooms: number;
  totalCapacity: number;
  currentOccupancy: number;
  amenities: string[];
  yearBuilt: number;
  rooms: Room[];
}

const mockBuildings: Building[] = [
  {
    id: 'building-001',
    name: 'Hinman Hall',
    address: '1000 Murray Hill Road',
    type: 'traditional',
    totalRooms: 200,
    availableRooms: 24,
    totalCapacity: 400,
    currentOccupancy: 376,
    amenities: ['Laundry', 'Study Rooms', 'Kitchen', 'Common Area'],
    yearBuilt: 1965,
    rooms: [
      {
        id: 'room-001',
        number: '101',
        type: 'double',
        capacity: 2,
        occupancy: 2,
        status: 'occupied',
        amenities: ['WiFi', 'Heating', 'Desk'],
        rent: 1200,
        residents: ['Alex Johnson', 'Mike Davis'],
      },
      {
        id: 'room-002',
        number: '102',
        type: 'single',
        capacity: 1,
        occupancy: 0,
        status: 'available',
        amenities: ['WiFi', 'Heating', 'Desk'],
        rent: 1400,
      },
      {
        id: 'room-003',
        number: '103',
        type: 'double',
        capacity: 2,
        occupancy: 0,
        status: 'maintenance',
        amenities: ['WiFi', 'Heating', 'Desk'],
        rent: 1200,
      },
    ],
  },
  {
    id: 'building-002',
    name: 'College-in-the-Woods',
    address: '2000 Forest Lane',
    type: 'suite-style',
    totalRooms: 150,
    availableRooms: 18,
    totalCapacity: 600,
    currentOccupancy: 528,
    amenities: ['Laundry', 'Study Rooms', 'Kitchen', 'Dining Hall', 'Recreation Center'],
    yearBuilt: 1975,
    rooms: [
      {
        id: 'room-004',
        number: 'A201',
        type: 'suite',
        capacity: 4,
        occupancy: 3,
        status: 'occupied',
        amenities: ['WiFi', 'Heating', 'Kitchen', 'Living Room'],
        rent: 1600,
        residents: ['Sarah Wilson', 'Emily Chen', 'Jessica Rodriguez'],
      },
    ],
  },
  {
    id: 'building-003',
    name: 'Mountainview College',
    address: '3000 Hill Drive',
    type: 'apartment',
    totalRooms: 100,
    availableRooms: 12,
    totalCapacity: 400,
    currentOccupancy: 352,
    amenities: ['Laundry', 'Parking', 'Kitchen', 'Living Room', 'Balcony'],
    yearBuilt: 1985,
    rooms: [],
  },
];

export const BuildingManagement: React.FC = () => {
  const [buildings] = useState<Building[]>(mockBuildings);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'building' | 'room'>('building');

  const openBuildingModal = (building: Building) => {
    setSelectedBuilding(building);
    setModalType('building');
    setIsModalOpen(true);
  };

  const openRoomModal = (room: Room) => {
    setSelectedRoom(room);
    setModalType('room');
    setIsModalOpen(true);
  };

  const getStatusBadge = (status: Room['status']) => {
    switch (status) {
      case 'available':
        return <Badge variant="success">Available</Badge>;
      case 'occupied':
        return <Badge variant="info">Occupied</Badge>;
      case 'maintenance':
        return <Badge variant="warning">Maintenance</Badge>;
      case 'reserved':
        return <Badge variant="secondary">Reserved</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getOccupancyPercentage = (occupancy: number, capacity: number) => {
    return Math.round((occupancy / capacity) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Page Header - Compact horizontal layout */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center space-y-4 xl:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white text-2xl shadow-md">
              🏢
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 text-display">
                Building Management
              </h1>
              <div className="flex items-center space-x-4 mt-1">
                <p className="text-gray-600 text-sm">
                  Manage buildings, rooms, and occupancy across campus
                </p>
                <Badge variant="info" className="bg-info text-white border-0 text-xs">
                  {buildings.length} Buildings
                </Badge>
                <Badge variant="success" className="bg-success text-white border-0 text-xs">
                  {buildings.reduce((sum, building) => sum + building.availableRooms, 0)} Available
                </Badge>
                <span className="text-xs text-gray-500">• Last updated: Just now</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="outline" className="hover:shadow-sm">
              <span className="flex items-center space-x-2">
                <span>📊</span>
                <span>Export Report</span>
              </span>
            </Button>
            <Button variant="primary" className="bg-gradient-primary hover:bg-primary-hover shadow-university">
              <span className="flex items-center space-x-2">
                <span>➕</span>
                <span>Add New Building</span>
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Overview Cards - Compact horizontal layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">🏢</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Total Buildings</p>
              <p className="text-lg font-bold text-gray-900">{buildings.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">🏠</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Total Rooms</p>
              <p className="text-lg font-bold text-gray-900">
                {buildings.reduce((sum, building) => sum + building.totalRooms, 0)}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">✅</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Available Rooms</p>
              <p className="text-lg font-bold text-gray-900">
                {buildings.reduce((sum, building) => sum + building.availableRooms, 0)}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">👥</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Occupancy Rate</p>
              <p className="text-lg font-bold text-gray-900">
                {Math.round(
                  (buildings.reduce((sum, building) => sum + building.currentOccupancy, 0) /
                    buildings.reduce((sum, building) => sum + building.totalCapacity, 0)) * 100
                )}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Buildings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {buildings.map((building) => (
          <Card key={building.id} hover className="cursor-pointer" onClick={() => openBuildingModal(building)}>
            <Card.Header>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{building.name}</h3>
                  <p className="text-sm text-gray-600">{building.address}</p>
                </div>
                <Badge variant="secondary" size="sm">
                  {building.type}
                </Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Total Rooms</p>
                    <p className="font-semibold">{building.totalRooms}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Available</p>
                    <p className="font-semibold text-green-600">{building.availableRooms}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Capacity</p>
                    <p className="font-semibold">{building.totalCapacity}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Occupancy</p>
                    <p className="font-semibold">{building.currentOccupancy}</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Occupancy Rate</span>
                    <span>{getOccupancyPercentage(building.currentOccupancy, building.totalCapacity)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{
                        width: `${getOccupancyPercentage(building.currentOccupancy, building.totalCapacity)}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-1">
                    {building.amenities.slice(0, 3).map((amenity) => (
                      <Badge key={amenity} variant="outline" size="sm">
                        {amenity}
                      </Badge>
                    ))}
                    {building.amenities.length > 3 && (
                      <Badge variant="outline" size="sm">
                        +{building.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Building Detail Modal */}
      <Modal
        isOpen={isModalOpen && modalType === 'building'}
        onClose={() => setIsModalOpen(false)}
        title={selectedBuilding?.name}
        size="lg"
      >
        {selectedBuilding && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Building Information</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Address:</strong> {selectedBuilding.address}</div>
                  <div><strong>Type:</strong> {selectedBuilding.type}</div>
                  <div><strong>Year Built:</strong> {selectedBuilding.yearBuilt}</div>
                  <div><strong>Total Rooms:</strong> {selectedBuilding.totalRooms}</div>
                  <div><strong>Total Capacity:</strong> {selectedBuilding.totalCapacity}</div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Current Status</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Available Rooms:</strong> {selectedBuilding.availableRooms}</div>
                  <div><strong>Current Occupancy:</strong> {selectedBuilding.currentOccupancy}</div>
                  <div><strong>Occupancy Rate:</strong> {getOccupancyPercentage(selectedBuilding.currentOccupancy, selectedBuilding.totalCapacity)}%</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {selectedBuilding.amenities.map((amenity) => (
                  <Badge key={amenity} variant="outline">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>

            {selectedBuilding.rooms.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Sample Rooms</h4>
                <div className="space-y-2">
                  {selectedBuilding.rooms.slice(0, 5).map((room) => (
                    <div
                      key={room.id}
                      className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                      onClick={() => openRoomModal(room)}
                    >
                      <div className="flex items-center space-x-4">
                        <div>
                          <div className="font-medium">Room {room.number}</div>
                          <div className="text-sm text-gray-500">{room.type} - ${room.rent}/month</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">{room.occupancy}/{room.capacity}</span>
                        {getStatusBadge(room.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Room Detail Modal */}
      <Modal
        isOpen={isModalOpen && modalType === 'room'}
        onClose={() => setIsModalOpen(false)}
        title={`Room ${selectedRoom?.number}`}
      >
        {selectedRoom && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Room Details</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Type:</strong> {selectedRoom.type}</div>
                  <div><strong>Capacity:</strong> {selectedRoom.capacity}</div>
                  <div><strong>Current Occupancy:</strong> {selectedRoom.occupancy}</div>
                  <div><strong>Monthly Rent:</strong> ${selectedRoom.rent}</div>
                  <div><strong>Status:</strong> {getStatusBadge(selectedRoom.status)}</div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
                <div className="space-y-1">
                  {selectedRoom.amenities.map((amenity) => (
                    <div key={amenity} className="text-sm">• {amenity}</div>
                  ))}
                </div>
              </div>
            </div>

            {selectedRoom.residents && selectedRoom.residents.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Current Residents</h4>
                <div className="space-y-2">
                  {selectedRoom.residents.map((resident) => (
                    <div key={resident} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm font-medium">{resident}</span>
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
              {selectedRoom.status === 'available' && (
                <Button variant="primary">
                  Assign Student
                </Button>
              )}
              {selectedRoom.status === 'maintenance' && (
                <Button variant="success">
                  Mark Available
                </Button>
              )}
              <Button variant="secondary">
                Edit Room
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};