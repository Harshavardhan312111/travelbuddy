
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Trip } from '../types';

interface TripContextType {
  trips: Trip[];
  loading: boolean;
  error: string | null;
  addTrip: (trip: Omit<Trip, 'id' | 'attendees' | 'status'>) => Promise<void>;
  updateTrip: (id: string, data: Partial<Trip>) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
  getTripById: (id: string) => Trip | undefined;
  refreshTrips: () => Promise<void>;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

// Demo trips data
const DEMO_TRIPS: Trip[] = [
  {
    id: '1',
    creatorId: 'user1',
    destination: 'Goa',
    startDate: '2024-06-15',
    endDate: '2024-06-22',
    budget: 15000,
    description: 'Beautiful beach vacation in Goa with friends. Looking for travel companions to share the experience.',
    style: ['beach', 'relaxation'],
    attendees: [],
    status: 'active'
  },
  {
    id: '2',
    creatorId: 'user2',
    destination: 'Manali',
    startDate: '2024-07-10',
    endDate: '2024-07-17',
    budget: 25000,
    description: 'Adventure trip to Manali. Enjoying snow, trekking, and mountain views. Perfect for nature lovers.',
    style: ['adventure', 'mountain'],
    attendees: [],
    status: 'active'
  },
  {
    id: '3',
    creatorId: 'user3',
    destination: 'Darjeeling',
    startDate: '2024-08-05',
    endDate: '2024-08-12',
    budget: 18000,
    description: 'Scenic train ride and tea plantation tour in Darjeeling. Great for photography and peaceful vibes.',
    style: ['scenic', 'culture'],
    attendees: [],
    status: 'active'
  },
  {
    id: '4',
    creatorId: 'user4',
    destination: 'Kerala',
    startDate: '2024-09-20',
    endDate: '2024-09-27',
    budget: 22000,
    description: 'Backwater houseboat cruise in Kerala. Experience the serene beauty of the backwaters.',
    style: ['backwater', 'relaxation'],
    attendees: [],
    status: 'active'
  },
  {
    id: '5',
    creatorId: 'user5',
    destination: 'Rajasthan',
    startDate: '2024-10-01',
    endDate: '2024-10-08',
    budget: 35000,
    description: 'Royal Rajasthan tour with palace stays and desert safari. Experience the rich culture and history.',
    style: ['cultural', 'luxury'],
    attendees: [],
    status: 'active'
  },
  {
    id: '6',
    creatorId: 'user6',
    destination: 'Andaman',
    startDate: '2024-11-15',
    endDate: '2024-11-22',
    budget: 40000,
    description: 'Island hopping and water sports in Andaman. Perfect for adventure seekers and beach lovers.',
    style: ['beach', 'adventure'],
    attendees: [],
    status: 'active'
  }
];

export const TripProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize from localStorage or use demo data
  useEffect(() => {
    const initializeTrips = () => {
      try {
        const storedTrips = localStorage.getItem('demo_trips');
        if (storedTrips) {
          const parsedTrips = JSON.parse(storedTrips);
          setTrips(parsedTrips);
        } else {
          // Set demo trips if none exist
          setTrips(DEMO_TRIPS);
          localStorage.setItem('demo_trips', JSON.stringify(DEMO_TRIPS));
        }
        setLoading(false);
      } catch (err) {
        console.error('Error initializing trips:', err);
        setError('Failed to load trips');
        setTrips(DEMO_TRIPS);
        setLoading(false);
      }
    };

    initializeTrips();
  }, []);

  const addTrip = async (tripData: Omit<Trip, 'id' | 'attendees' | 'status'>) => {
    try {
      setLoading(true);
      const newTrip: Trip = {
        ...tripData,
        id: `trip-${Date.now()}`,
        attendees: [],
        status: 'active'
      };
      
      const updatedTrips = [...trips, newTrip];
      setTrips(updatedTrips);
      localStorage.setItem('demo_trips', JSON.stringify(updatedTrips));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add trip');
    } finally {
      setLoading(false);
    }
  };

  const updateTrip = async (id: string, data: Partial<Trip>) => {
    try {
      setLoading(true);
      const updatedTrips = trips.map(trip => 
        trip.id === id ? { ...trip, ...data } : trip
      );
      setTrips(updatedTrips);
      localStorage.setItem('demo_trips', JSON.stringify(updatedTrips));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update trip');
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id: string) => {
    try {
      setLoading(true);
      const updatedTrips = trips.filter(trip => trip.id !== id);
      setTrips(updatedTrips);
      localStorage.setItem('demo_trips', JSON.stringify(updatedTrips));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete trip');
    } finally {
      setLoading(false);
    }
  };

  const getTripById = (id: string) => trips.find(t => t.id === id);

  const refreshTrips = async () => {
    try {
      setLoading(true);
      // Just reload from localStorage
      const storedTrips = localStorage.getItem('demo_trips');
      if (storedTrips) {
        const parsedTrips = JSON.parse(storedTrips);
        setTrips(parsedTrips);
      } else {
        setTrips(DEMO_TRIPS);
        localStorage.setItem('demo_trips', JSON.stringify(DEMO_TRIPS));
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh trips');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="trip-provider-container">
      <TripContext.Provider value={{ 
        trips, 
        loading, 
        error, 
        addTrip, 
        updateTrip, 
        deleteTrip, 
        getTripById,
        refreshTrips
      }}>
        {children}
      </TripContext.Provider>
    </div>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);
  if (!context) throw new Error('useTrips must be used within TripProvider');
  return context;
};
