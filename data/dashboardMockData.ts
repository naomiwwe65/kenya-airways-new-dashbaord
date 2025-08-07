// Mock data for Kenya Airways MRO Dashboard

// Status enums for various components
export enum OrderStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed', 
  CANCELLED = 'Cancelled'
}

export enum StockStatus {
  IN_STOCK = 'In Stock',
  LOW_STOCK = 'Low Stock',
  OUT_OF_STOCK = 'Out of Stock'
}

export enum MROTaskStatus {
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  DELAYED = 'Delayed'
}

export enum PartCategory {
  ENGINE_COMPONENTS = 'Engine Components',
  HYDRAULIC_SYSTEMS = 'Hydraulic Systems', 
  AVIONICS = 'Avionics',
  LANDING_GEAR = 'Landing Gear',
  FUEL_SYSTEMS = 'Fuel Systems',
  OTHER = 'Other'
}

export enum ActivityType {
  RESTOCK = 'restock',
  ORDER_COMPLETED = 'order_completed',
  MRO_STARTED = 'mro_started',
  LOW_STOCK_ALERT = 'low_stock_alert'
}

export const mockRootProps = {
  user: {
    id: 'user-1',
    name: 'John Kamau',
    email: 'john.kamau@kenyaairways.com',
    avatar: 'https://i.pravatar.cc/40?img=1',
    role: 'Inventory Manager' as const
  },
  currentDate: '2025-07-26T00:00:00.000Z'
};

export const mockQuery = {
  dashboardStats: {
    totalInventoryItems: {
      value: 3542,
      change: 12,
      period: 'last month' as const
    },
    lowStockItems: {
      value: 12,
      change: 3,
      period: 'yesterday' as const
    },
    pendingOrders: {
      value: 5,
      change: -2,
      period: 'yesterday' as const
    },
    activeMROTasks: {
      value: 8,
      change: 0,
      period: 'yesterday' as const
    }
  },
  inventoryTrendData: [
    { date: '2025-07-01', partsUsed: 45, partsOrdered: 38 },
    { date: '2025-07-05', partsUsed: 52, partsOrdered: 41 },
    { date: '2025-07-10', partsUsed: 68, partsOrdered: 55 },
    { date: '2025-07-15', partsUsed: 89, partsOrdered: 72 },
    { date: '2025-07-20', partsUsed: 125, partsOrdered: 98 },
    { date: '2025-07-25', partsUsed: 110, partsOrdered: 85 },
    { date: '2025-07-26', partsUsed: 95, partsOrdered: 78 }
  ],
  partsCategoryData: [
    { category: PartCategory.ENGINE_COMPONENTS, value: 35, color: '#EC2227' },
    { category: PartCategory.HYDRAULIC_SYSTEMS, value: 25, color: '#1E40AF' },
    { category: PartCategory.AVIONICS, value: 15, color: '#059669' },
    { category: PartCategory.LANDING_GEAR, value: 12, color: '#F59E0B' },
    { category: PartCategory.FUEL_SYSTEMS, value: 8, color: '#7C3AED' },
    { category: PartCategory.OTHER, value: 5, color: '#6B7280' }
  ],

  recentActivities: [
    {
      id: 'activity-1',
      type: ActivityType.RESTOCK,
      title: 'Engine Part #AFX2103 restocked',
      description: 'Quantity: 5 units added to inventory',
      timestamp: '2025-07-26T10:00:00.000Z',
      icon: 'package' as const
    },
    {
      id: 'activity-2', 
      type: ActivityType.ORDER_COMPLETED,
      title: 'Order #KQ1078 completed',
      description: 'Order for hydraulic components fulfilled',
      timestamp: '2025-07-26T07:00:00.000Z',
      icon: 'check-circle' as const
    },
    {
      id: 'activity-3',
      type: ActivityType.MRO_STARTED,
      title: 'MRO Task #M2207 started', 
      description: 'Routine maintenance for Boeing 787-8',
      timestamp: '2025-07-25T16:00:00.000Z',
      icon: 'wrench' as const
    },
    {
      id: 'activity-4',
      type: ActivityType.LOW_STOCK_ALERT,
      title: 'Low stock alert for Landing Gear parts',
      description: '3 parts below minimum threshold',
      timestamp: '2025-07-25T14:00:00.000Z',
      icon: 'alert-triangle' as const
    }
  ],
  lowStockItems: [
    {
      id: 'part-1',
      partNumber: 'FP2887',
      name: 'Fuel Pump',
      currentStock: 2,
      minimumStock: 5,
      status: StockStatus.LOW_STOCK
    },
    {
      id: 'part-2', 
      partNumber: 'AF1122',
      name: 'Air Filter',
      currentStock: 3,
      minimumStock: 10,
      status: StockStatus.LOW_STOCK
    },
    {
      id: 'part-3',
      partNumber: 'HV3390', 
      name: 'Hydraulic Valve',
      currentStock: 1,
      minimumStock: 3,
      status: StockStatus.LOW_STOCK
    },
    {
      id: 'part-4',
      partNumber: 'OS4578',
      name: 'Oxygen Sensor',
      currentStock: 2,
      minimumStock: 6,
      status: StockStatus.LOW_STOCK
    }
  ],
  notifications: [
    {
      id: 'notif-1',
      type: 'low_stock' as const,
      message: 'Fuel Pump #FP2887 is running low',
      timestamp: '2025-07-26T09:30:00.000Z',
      read: false
    }
  ]
};