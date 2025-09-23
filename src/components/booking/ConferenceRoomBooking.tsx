import React, { useState, useEffect } from 'react';
import { Button, Input, Select, Badge } from '../ui';
import { SYSTEM_CONSTANTS } from '../../data/constants';

interface ConferenceRoom {
  id: string;
  name: string;
  building: string;
  capacity: number;
  equipment: string[];
  hourlyRate: number;
  available: boolean;
}

interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  organizer: string;
  attendees: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  totalCost: number;
  isGroupBooking?: boolean;
  groupId?: string;
  groupName?: string;
}

interface GroupBooking {
  id: string;
  name: string;
  description: string;
  organizer: string;
  startDate: string;
  endDate: string;
  bookings: Booking[];
  totalCost: number;
  status: 'active' | 'completed' | 'cancelled';
}

const conferenceRooms: ConferenceRoom[] = [
  {
    id: 'cr-001',
    name: 'Executive Boardroom',
    building: 'Administration Building',
    capacity: 12,
    equipment: ['Projector', 'Video Conferencing', 'Whiteboard', 'WiFi'],
    hourlyRate: 50,
    available: true
  },
  {
    id: 'cr-002',
    name: 'Large Conference Room',
    building: 'Student Services',
    capacity: 20,
    equipment: ['Projector', 'Audio System', 'Whiteboard', 'WiFi'],
    hourlyRate: 35,
    available: true
  },
  {
    id: 'cr-003',
    name: 'Small Meeting Room',
    building: 'Academic Affairs',
    capacity: 8,
    equipment: ['TV Display', 'WiFi'],
    hourlyRate: 25,
    available: true
  },
  {
    id: 'cr-004',
    name: 'Innovation Lab',
    building: 'Technology Center',
    capacity: 15,
    equipment: ['Smart Board', 'Video Conferencing', 'Collaboration Tools', 'WiFi'],
    hourlyRate: 45,
    available: true
  }
];

const generateMockBookings = (): Booking[] => [
  {
    id: 'b-001',
    roomId: 'cr-001',
    roomName: 'Executive Boardroom',
    date: '2024-09-25',
    startTime: '09:00',
    endTime: '11:00',
    purpose: 'Dean\'s Council Meeting',
    organizer: 'Dr. Sarah Johnson',
    attendees: 10,
    status: 'confirmed',
    totalCost: 100
  },
  {
    id: 'b-002',
    roomId: 'cr-002',
    roomName: 'Large Conference Room',
    date: '2024-09-26',
    startTime: '14:00',
    endTime: '16:00',
    purpose: 'Student Advisory Committee',
    organizer: 'Michael Chen',
    attendees: 18,
    status: 'confirmed',
    totalCost: 70
  },
  {
    id: 'b-003',
    roomId: 'cr-003',
    roomName: 'Small Meeting Room',
    date: '2024-09-24',
    startTime: '10:30',
    endTime: '12:00',
    purpose: 'Housing Policy Review',
    organizer: 'Jennifer Martinez',
    attendees: 6,
    status: 'pending',
    totalCost: 37.50
  },
  // Group booking sessions
  {
    id: 'b-004',
    roomId: 'cr-001',
    roomName: 'Executive Boardroom',
    date: '2024-09-30',
    startTime: '09:00',
    endTime: '12:00',
    purpose: 'Leadership Conference - Opening Session',
    organizer: 'Dr. Emily Rodriguez',
    attendees: 12,
    status: 'confirmed',
    totalCost: 150,
    isGroupBooking: true,
    groupId: 'gb-001',
    groupName: 'Fall Leadership Conference'
  },
  {
    id: 'b-005',
    roomId: 'cr-002',
    roomName: 'Large Conference Room',
    date: '2024-09-30',
    startTime: '13:00',
    endTime: '17:00',
    purpose: 'Leadership Conference - Workshop Sessions',
    organizer: 'Dr. Emily Rodriguez',
    attendees: 20,
    status: 'confirmed',
    totalCost: 140,
    isGroupBooking: true,
    groupId: 'gb-001',
    groupName: 'Fall Leadership Conference'
  },
  {
    id: 'b-006',
    roomId: 'cr-001',
    roomName: 'Executive Boardroom',
    date: '2024-10-01',
    startTime: '09:00',
    endTime: '12:00',
    purpose: 'Leadership Conference - Closing Session',
    organizer: 'Dr. Emily Rodriguez',
    attendees: 12,
    status: 'confirmed',
    totalCost: 150,
    isGroupBooking: true,
    groupId: 'gb-001',
    groupName: 'Fall Leadership Conference'
  }
];

const generateMockGroupBookings = (): GroupBooking[] => [
  {
    id: 'gb-001',
    name: 'Fall Leadership Conference',
    description: 'Three-day leadership development conference for university administration and staff',
    organizer: 'Dr. Emily Rodriguez',
    startDate: '2024-09-30',
    endDate: '2024-10-01',
    bookings: [],
    totalCost: 440,
    status: 'active'
  },
  {
    id: 'gb-002',
    name: 'Student Orientation Week',
    description: 'New student orientation sessions and workshops',
    organizer: 'Student Affairs Office',
    startDate: '2024-08-26',
    endDate: '2024-08-30',
    bookings: [],
    totalCost: 850,
    status: 'completed'
  }
];

export const ConferenceRoomBooking: React.FC = () => {
  const [rooms] = useState<ConferenceRoom[]>(conferenceRooms);
  const [bookings, setBookings] = useState<Booking[]>(generateMockBookings());
  const [groupBookings, setGroupBookings] = useState<GroupBooking[]>(generateMockGroupBookings());
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showGroupBookingForm, setShowGroupBookingForm] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<ConferenceRoom | null>(null);
  const [viewMode, setViewMode] = useState<'rooms' | 'bookings' | 'groups'>('rooms');
  const [filterDate, setFilterDate] = useState('');
  const [filterBuilding, setFilterBuilding] = useState('');

  const [bookingForm, setBookingForm] = useState({
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
    organizer: '',
    attendees: '',
    specialRequests: ''
  });

  const [groupBookingForm, setGroupBookingForm] = useState({
    name: '',
    description: '',
    organizer: '',
    startDate: '',
    endDate: '',
    sessions: [
      {
        date: '',
        startTime: '',
        endTime: '',
        roomId: '',
        purpose: '',
        attendees: ''
      }
    ]
  });

  const buildings = Array.from(new Set(rooms.map(room => room.building)));
  const today = new Date().toISOString().split('T')[0];

  const filteredRooms = rooms.filter(room => {
    if (filterBuilding && room.building !== filterBuilding) return false;
    return true;
  });

  const filteredBookings = bookings.filter(booking => {
    if (filterDate && booking.date !== filterDate) return false;
    return true;
  });

  const calculateCost = (room: ConferenceRoom, startTime: string, endTime: string): number => {
    if (!startTime || !endTime) return 0;
    const start = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    return hours * room.hourlyRate;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const totalCost = calculateCost(selectedRoom, bookingForm.startTime, bookingForm.endTime);

    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      date: bookingForm.date,
      startTime: bookingForm.startTime,
      endTime: bookingForm.endTime,
      purpose: bookingForm.purpose,
      organizer: bookingForm.organizer,
      attendees: parseInt(bookingForm.attendees),
      status: 'pending',
      totalCost
    };

    setBookings([...bookings, newBooking]);
    setShowBookingForm(false);
    setSelectedRoom(null);
    setBookingForm({
      date: '',
      startTime: '',
      endTime: '',
      purpose: '',
      organizer: '',
      attendees: '',
      specialRequests: ''
    });
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'cancelled' as const }
        : booking
    ));
  };

  const confirmBooking = (bookingId: string) => {
    setBookings(bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'confirmed' as const }
        : booking
    ));
  };

  const addSessionToGroup = () => {
    setGroupBookingForm({
      ...groupBookingForm,
      sessions: [
        ...groupBookingForm.sessions,
        {
          date: '',
          startTime: '',
          endTime: '',
          roomId: '',
          purpose: '',
          attendees: ''
        }
      ]
    });
  };

  const removeSessionFromGroup = (index: number) => {
    setGroupBookingForm({
      ...groupBookingForm,
      sessions: groupBookingForm.sessions.filter((_, i) => i !== index)
    });
  };

  const updateGroupSession = (index: number, field: string, value: string) => {
    const updatedSessions = [...groupBookingForm.sessions];
    updatedSessions[index] = { ...updatedSessions[index], [field]: value };
    setGroupBookingForm({ ...groupBookingForm, sessions: updatedSessions });
  };

  const calculateGroupBookingCost = (): number => {
    return groupBookingForm.sessions.reduce((total, session) => {
      if (!session.roomId || !session.startTime || !session.endTime) return total;
      const room = rooms.find(r => r.id === session.roomId);
      if (!room) return total;
      return total + calculateCost(room, session.startTime, session.endTime);
    }, 0);
  };

  const handleGroupBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const groupId = `gb-${Date.now()}`;
    const totalCost = calculateGroupBookingCost();

    // Create individual bookings for each session
    const newBookings = groupBookingForm.sessions.map((session, index) => {
      const room = rooms.find(r => r.id === session.roomId);
      return {
        id: `b-${Date.now()}-${index}`,
        roomId: session.roomId,
        roomName: room?.name || '',
        date: session.date,
        startTime: session.startTime,
        endTime: session.endTime,
        purpose: session.purpose,
        organizer: groupBookingForm.organizer,
        attendees: parseInt(session.attendees),
        status: 'pending' as const,
        totalCost: room ? calculateCost(room, session.startTime, session.endTime) : 0,
        isGroupBooking: true,
        groupId,
        groupName: groupBookingForm.name
      };
    });

    // Create group booking record
    const newGroupBooking: GroupBooking = {
      id: groupId,
      name: groupBookingForm.name,
      description: groupBookingForm.description,
      organizer: groupBookingForm.organizer,
      startDate: groupBookingForm.startDate,
      endDate: groupBookingForm.endDate,
      bookings: newBookings,
      totalCost,
      status: 'active'
    };

    setBookings([...bookings, ...newBookings]);
    setGroupBookings([...groupBookings, newGroupBooking]);
    setShowGroupBookingForm(false);

    // Reset form
    setGroupBookingForm({
      name: '',
      description: '',
      organizer: '',
      startDate: '',
      endDate: '',
      sessions: [
        {
          date: '',
          startTime: '',
          endTime: '',
          roomId: '',
          purpose: '',
          attendees: ''
        }
      ]
    });
  };

  return (
    <div className="space-y-4">
      {/* Enhanced Header with Green Theme */}
      <div className="bg-gradient-to-r from-[#005A43] to-[#169B62] rounded-xl p-4 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-white">
            <h1 className="text-xl font-bold flex items-center space-x-2">
              <span className="text-2xl">📅</span>
              <span>Conference Room Booking</span>
            </h1>
            <p className="text-green-100 text-sm mt-1">Quick and easy room reservations for all students and staff</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-white/10 backdrop-blur rounded-lg p-0.5 flex">
              <Button
                size="sm"
                variant={viewMode === 'rooms' ? 'primary' : 'ghost'}
                className={`text-xs px-3 py-1.5 ${
                  viewMode === 'rooms' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewMode('rooms')}
              >
                🏢 Available
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'bookings' ? 'primary' : 'ghost'}
                className={`text-xs px-3 py-1.5 ${
                  viewMode === 'bookings' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewMode('bookings')}
              >
                📋 My Bookings
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'groups' ? 'primary' : 'ghost'}
                className={`text-xs px-3 py-1.5 ${
                  viewMode === 'groups' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewMode('groups')}
              >
                👥 Groups
              </Button>
            </div>
            <Button
              size="sm"
              className="bg-[#169B62] text-white hover:bg-[#009451] border-0 text-xs px-3 py-1.5 shadow-md animate-pulse"
              onClick={() => setShowBookingForm(true)}
            >
              ✨ Quick Book
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-xs px-3 py-1.5"
              onClick={() => setShowGroupBookingForm(true)}
            >
              + Group Booking
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="bg-[#f0fdf4] border border-[#169B62]/30 rounded-lg p-2 text-center">
          <p className="text-xs text-[#169B62] font-medium">Available Today</p>
          <p className="text-lg font-bold text-[#005A43]">4 Rooms</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 text-center">
          <p className="text-xs text-blue-600 font-medium">Your Bookings</p>
          <p className="text-lg font-bold text-blue-700">{bookings.filter(b => b.status === 'confirmed').length}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 text-center">
          <p className="text-xs text-purple-600 font-medium">Capacity Range</p>
          <p className="text-lg font-bold text-purple-700">8-20 People</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 text-center">
          <p className="text-xs text-yellow-600 font-medium">Avg. Rate</p>
          <p className="text-lg font-bold text-yellow-700">$35/hr</p>
        </div>
      </div>

      {viewMode === 'rooms' && (
        <>
          {/* Compact Filters */}
          <div className="bg-gradient-to-r from-[#f0fdf4] to-white rounded-lg border border-[#169B62]/30 p-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium text-gray-700">🏢 Building:</span>
                <Select
                  value={filterBuilding}
                  onChange={(e) => setFilterBuilding(e.target.value)}
                  className="text-xs py-1 px-2"
                >
                  <option value="">All</option>
                  {buildings.map(building => (
                    <option key={building} value={building}>{building.split(' ').map(w => w.substring(0, 3)).join(' ')}</option>
                  ))}
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium text-gray-700">👥 Capacity:</span>
                <Select className="text-xs py-1 px-2">
                  <option value="">Any</option>
                  <option value="5">5+</option>
                  <option value="10">10+</option>
                  <option value="15">15+</option>
                  <option value="20">20+</option>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium text-gray-700">📅 Date:</span>
                <Input
                  type="date"
                  min={today}
                  className="text-xs py-1 px-2"
                />
              </div>
              <Button
                size="sm"
                variant="primary"
                className="ml-auto bg-green-600 hover:bg-green-700 border-0 text-xs px-3 py-1"
              >
                🔍 Apply Filters
              </Button>
            </div>
          </div>

          {/* Compact Room Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredRooms.map((room) => (
              <div key={room.id} className="bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{room.name}</h3>
                    <p className="text-xs text-gray-600">{room.building}</p>
                  </div>
                  <Badge
                    variant={room.available ? 'success' : 'danger'}
                    className="text-xs px-2 py-0.5"
                  >
                    {room.available ? 'Open' : 'Busy'}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-gray-50 rounded p-2">
                    <p className="text-xs text-gray-500">👥 Capacity</p>
                    <p className="text-sm font-semibold text-gray-900">{room.capacity}</p>
                  </div>
                  <div className="bg-green-50 rounded p-2">
                    <p className="text-xs text-gray-500">💵 Rate</p>
                    <p className="text-sm font-semibold text-green-700">${room.hourlyRate}/hr</p>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex flex-wrap gap-1">
                    {room.equipment.slice(0, 3).map((item, index) => (
                      <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                        {item}
                      </span>
                    ))}
                    {room.equipment.length > 3 && (
                      <span className="text-xs text-gray-500">+{room.equipment.length - 3}</span>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => {
                    setSelectedRoom(room);
                    setShowBookingForm(true);
                  }}
                  disabled={!room.available}
                  size="sm"
                  className="w-full bg-green-600 hover:bg-green-700 border-0 text-xs"
                >
                  📅 Book Now
                </Button>
              </div>
            ))}
          </div>
        </>
      )}

      {viewMode === 'bookings' && (
        <>
          {/* Compact Booking Filters */}
          <div className="bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-200 p-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-gray-700">🔍 Filter:</span>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                min={today}
                className="text-xs py-1 px-2"
                placeholder="Date"
              />
              <Select className="text-xs py-1 px-2">
                <option value="">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </Select>
              <Button
                size="sm"
                className="ml-auto bg-blue-600 hover:bg-blue-700 border-0 text-xs px-3 py-1"
              >
                Apply
              </Button>
            </div>
          </div>

          {/* Compact Bookings List */}
          <div className="space-y-3">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all p-3">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">{booking.roomName}</h3>
                      <Badge
                        variant={
                          booking.status === 'confirmed' ? 'success' :
                          booking.status === 'pending' ? 'warning' : 'danger'
                        }
                        className="text-xs px-2 py-0.5"
                      >
                        {booking.status}
                      </Badge>
                      {booking.isGroupBooking && (
                        <Badge variant="info" className="text-xs px-2 py-0.5">
                          Group
                        </Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">📅</span>
                        <span className="ml-1 text-gray-700">{booking.date}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">⏰</span>
                        <span className="ml-1 text-gray-700">{booking.startTime}-{booking.endTime}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">👥</span>
                        <span className="ml-1 text-gray-700">{booking.attendees} people</span>
                      </div>
                      <div>
                        <span className="text-gray-500">💵</span>
                        <span className="ml-1 font-semibold text-green-700">${booking.totalCost}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      <span className="font-medium">Purpose:</span> {booking.purpose}
                    </p>
                  </div>

                  <div className="flex space-x-1">
                    {booking.status === 'pending' && (
                      <Button
                        variant="primary"
                        size="sm"
                        className="text-xs px-2 py-1 bg-green-600 hover:bg-green-700 border-0"
                        onClick={() => confirmBooking(booking.id)}
                      >
                        ✓ Confirm
                      </Button>
                    )}
                    {booking.status !== 'cancelled' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs px-2 py-1 border-red-300 text-red-600 hover:bg-red-50"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        × Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {filteredBookings.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-4xl">📅</span>
                <p className="text-gray-500 mt-2">No bookings found</p>
                <Button
                  variant="primary"
                  size="sm"
                  className="mt-3 bg-green-600 hover:bg-green-700 border-0"
                  onClick={() => setShowBookingForm(true)}
                >
                  Make Your First Booking
                </Button>
              </div>
            )}
          </div>
        </>
      )}

      {viewMode === 'groups' && (
        <>
          {/* Group Bookings List */}
          <div className="space-y-6">
            {groupBookings.map((group) => (
              <div key={group.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                      <Badge
                        variant={
                          group.status === 'active' ? 'success' :
                          group.status === 'completed' ? 'secondary' : 'danger'
                        }
                      >
                        {group.status.charAt(0).toUpperCase() + group.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-3">{group.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <p><span className="font-medium">Organizer:</span> {group.organizer}</p>
                      </div>
                      <div>
                        <p><span className="font-medium">Duration:</span> {group.startDate} to {group.endDate}</p>
                      </div>
                      <div>
                        <p><span className="font-medium">Total Cost:</span> ${group.totalCost}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Group Booking Sessions */}
                <div className="mt-4">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Sessions ({bookings.filter(b => b.groupId === group.id).length})</h4>
                  <div className="space-y-3">
                    {bookings.filter(booking => booking.groupId === group.id).map((booking) => (
                      <div key={booking.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h5 className="font-medium text-gray-900">{booking.roomName}</h5>
                              <Badge
                                variant={
                                  booking.status === 'confirmed' ? 'success' :
                                  booking.status === 'pending' ? 'warning' : 'danger'
                                }
                                className="text-xs"
                              >
                                {booking.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                              <p><span className="font-medium">Date:</span> {booking.date}</p>
                              <p><span className="font-medium">Time:</span> {booking.startTime} - {booking.endTime}</p>
                              <p><span className="font-medium">Purpose:</span> {booking.purpose}</p>
                              <p><span className="font-medium">Cost:</span> ${booking.totalCost}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {booking.status === 'pending' && (
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => confirmBooking(booking.id)}
                              >
                                Confirm
                              </Button>
                            )}
                            {booking.status !== 'cancelled' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => cancelBooking(booking.id)}
                              >
                                Cancel
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {groupBookings.length === 0 && (
              <div className="text-center py-8 bg-white rounded-lg border border-gray-200">
                <p className="text-gray-500">No group bookings found.</p>
                <Button
                  variant="primary"
                  className="mt-4"
                  onClick={() => setShowGroupBookingForm(true)}
                >
                  Create Your First Group Booking
                </Button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Booking Form Modal */}
      {showBookingForm && selectedRoom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Book {selectedRoom.name}
                </h2>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date *
                    </label>
                    <Input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      min={today}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Attendees *
                    </label>
                    <Input
                      type="number"
                      required
                      min="1"
                      max={selectedRoom.capacity}
                      value={bookingForm.attendees}
                      onChange={(e) => setBookingForm({...bookingForm, attendees: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Time *
                    </label>
                    <Input
                      type="time"
                      required
                      value={bookingForm.startTime}
                      onChange={(e) => setBookingForm({...bookingForm, startTime: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Time *
                    </label>
                    <Input
                      type="time"
                      required
                      value={bookingForm.endTime}
                      onChange={(e) => setBookingForm({...bookingForm, endTime: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purpose/Event Title *
                  </label>
                  <Input
                    type="text"
                    required
                    value={bookingForm.purpose}
                    onChange={(e) => setBookingForm({...bookingForm, purpose: e.target.value})}
                    placeholder="e.g., Staff Meeting, Training Session"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Organizer Name *
                  </label>
                  <Input
                    type="text"
                    required
                    value={bookingForm.organizer}
                    onChange={(e) => setBookingForm({...bookingForm, organizer: e.target.value})}
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows={3}
                    value={bookingForm.specialRequests}
                    onChange={(e) => setBookingForm({...bookingForm, specialRequests: e.target.value})}
                    placeholder="Any special equipment or setup requirements..."
                  />
                </div>

                {/* Cost Calculation */}
                {bookingForm.startTime && bookingForm.endTime && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Booking Summary</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Room: {selectedRoom.name}</p>
                      <p>Duration: {bookingForm.startTime} - {bookingForm.endTime}</p>
                      <p>Rate: ${selectedRoom.hourlyRate}/hour</p>
                      <p className="font-medium text-gray-900">
                        Total Cost: ${calculateCost(selectedRoom, bookingForm.startTime, bookingForm.endTime)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowBookingForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Submit Booking Request
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Group Booking Form Modal */}
      {showGroupBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Create Group Booking
                </h2>
                <button
                  onClick={() => setShowGroupBookingForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleGroupBookingSubmit} className="space-y-6">
                {/* Group Details */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Group Booking Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event/Conference Name *
                      </label>
                      <Input
                        type="text"
                        required
                        value={groupBookingForm.name}
                        onChange={(e) => setGroupBookingForm({...groupBookingForm, name: e.target.value})}
                        placeholder="e.g., Fall Leadership Conference"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Organizer Name *
                      </label>
                      <Input
                        type="text"
                        required
                        value={groupBookingForm.organizer}
                        onChange={(e) => setGroupBookingForm({...groupBookingForm, organizer: e.target.value})}
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      rows={3}
                      value={groupBookingForm.description}
                      onChange={(e) => setGroupBookingForm({...groupBookingForm, description: e.target.value})}
                      placeholder="Brief description of the event or conference..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date *
                      </label>
                      <Input
                        type="date"
                        required
                        value={groupBookingForm.startDate}
                        onChange={(e) => setGroupBookingForm({...groupBookingForm, startDate: e.target.value})}
                        min={today}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date *
                      </label>
                      <Input
                        type="date"
                        required
                        value={groupBookingForm.endDate}
                        onChange={(e) => setGroupBookingForm({...groupBookingForm, endDate: e.target.value})}
                        min={groupBookingForm.startDate || today}
                      />
                    </div>
                  </div>
                </div>

                {/* Sessions */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Booking Sessions</h3>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={addSessionToGroup}
                    >
                      + Add Session
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {groupBookingForm.sessions.map((session, index) => (
                      <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-md font-medium text-gray-900">Session {index + 1}</h4>
                          {groupBookingForm.sessions.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSessionFromGroup(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Date *
                            </label>
                            <Input
                              type="date"
                              required
                              value={session.date}
                              onChange={(e) => updateGroupSession(index, 'date', e.target.value)}
                              min={groupBookingForm.startDate || today}
                              max={groupBookingForm.endDate || undefined}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Start Time *
                            </label>
                            <Input
                              type="time"
                              required
                              value={session.startTime}
                              onChange={(e) => updateGroupSession(index, 'startTime', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              End Time *
                            </label>
                            <Input
                              type="time"
                              required
                              value={session.endTime}
                              onChange={(e) => updateGroupSession(index, 'endTime', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Room *
                            </label>
                            <Select
                              required
                              value={session.roomId}
                              onChange={(e) => updateGroupSession(index, 'roomId', e.target.value)}
                            >
                              <option value="">Select a room</option>
                              {rooms.filter(room => room.available).map(room => (
                                <option key={room.id} value={room.id}>
                                  {room.name} - {room.building} (${room.hourlyRate}/hr)
                                </option>
                              ))}
                            </Select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Attendees *
                            </label>
                            <Input
                              type="number"
                              required
                              min="1"
                              value={session.attendees}
                              onChange={(e) => updateGroupSession(index, 'attendees', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Session Purpose *
                            </label>
                            <Input
                              type="text"
                              required
                              value={session.purpose}
                              onChange={(e) => updateGroupSession(index, 'purpose', e.target.value)}
                              placeholder="e.g., Opening Session"
                            />
                          </div>
                        </div>

                        {/* Session Cost Preview */}
                        {session.roomId && session.startTime && session.endTime && (
                          <div className="mt-3 p-3 bg-gray-50 rounded">
                            <p className="text-sm text-gray-600">
                              Session Cost: ${(() => {
                                const room = rooms.find(r => r.id === session.roomId);
                                return room ? calculateCost(room, session.startTime, session.endTime) : 0;
                              })()}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total Cost Summary */}
                <div className="bg-primary-light p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Booking Summary</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Event: {groupBookingForm.name || 'Untitled Event'}</p>
                    <p>Sessions: {groupBookingForm.sessions.length}</p>
                    <p className="font-medium text-gray-900">
                      Total Estimated Cost: ${calculateGroupBookingCost()}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowGroupBookingForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Submit Group Booking
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};