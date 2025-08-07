// Extended mock data for all Kenya Airways MRO pages
import { OrderStatus, StockStatus, MROTaskStatus, PartCategory, ActivityType } from './dashboardMockData';

// Additional enums for missing pages
export enum OrderType {
  ISSUE = 'Issue',
  RESTOCK = 'Restock'
}

export enum TaskStatus {
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  DELAYED = 'Delayed',
  ON_HOLD = 'On Hold'
}

export enum FileType {
  EXCEL = 'excel',
  CSV = 'csv'
}

export enum NotificationType {
  LOW_STOCK = 'low_stock',
  ORDER_UPDATE = 'order_update',
  MRO_UPDATE = 'mro_update',
  SYSTEM_ALERT = 'system_alert'
}

export enum UserRole {
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  ENGINEER = 'Engineer',
  OPERATOR = 'Operator'
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}

// Mock data for Inventory Page
export const mockInventoryData = {
  parts: [
    {
      id: 'part-1',
      partNumber: 'ENG-001',
      name: 'Turbine Blade',
      category: PartCategory.ENGINE_COMPONENTS,
      currentStock: 15,
      minimumStock: 10,
      status: StockStatus.IN_STOCK,
      unitPrice: 25000,
      supplier: 'Boeing Parts Inc',
      location: 'Warehouse A-1',
      lastUpdated: '2025-07-25T14:30:00.000Z'
    },
    {
      id: 'part-2',
      partNumber: 'HYD-002',
      name: 'Hydraulic Pump',
      category: PartCategory.HYDRAULIC_SYSTEMS,
      currentStock: 3,
      minimumStock: 5,
      status: StockStatus.LOW_STOCK,
      unitPrice: 18000,
      supplier: 'Airbus Systems',
      location: 'Warehouse B-2',
      lastUpdated: '2025-07-26T09:15:00.000Z'
    },
    {
      id: 'part-3',
      partNumber: 'AVI-003',
      name: 'Navigation Display',
      category: PartCategory.AVIONICS,
      currentStock: 8,
      minimumStock: 3,
      status: StockStatus.IN_STOCK,
      unitPrice: 45000,
      supplier: 'Honeywell Aerospace',
      location: 'Warehouse C-1',
      lastUpdated: '2025-07-24T11:20:00.000Z'
    },
    {
      id: 'part-4',
      partNumber: 'LG-004',
      name: 'Landing Gear Strut',
      category: PartCategory.LANDING_GEAR,
      currentStock: 0,
      minimumStock: 2,
      status: StockStatus.OUT_OF_STOCK,
      unitPrice: 75000,
      supplier: 'Safran Landing Systems',
      location: 'Warehouse D-3',
      lastUpdated: '2025-07-23T16:45:00.000Z'
    },
    {
      id: 'part-5',
      partNumber: 'FUEL-005',
      name: 'Fuel Injection Nozzle',
      category: PartCategory.FUEL_SYSTEMS,
      currentStock: 12,
      minimumStock: 8,
      status: StockStatus.IN_STOCK,
      unitPrice: 8500,
      supplier: 'Rolls-Royce',
      location: 'Warehouse A-2',
      lastUpdated: '2025-07-26T08:30:00.000Z'
    }
  ]
};

// Mock data for Orders Page
export const mockOrdersData = {
  orders: [
    {
      id: 'order-1',
      orderId: 'KQ-000001',
      partId: 'part-1',
      partName: 'Turbine Blade',
      partNumber: 'ENG-001',
      quantity: 5,
      orderType: OrderType.ISSUE,
      status: OrderStatus.PENDING,
      requestedBy: 'John Kamau',
      orderDate: '2025-07-26T08:00:00.000Z',
      expectedDate: '2025-07-28T08:00:00.000Z',
      notes: 'Urgent requirement for aircraft 5Y-KQA'
    },
    {
      id: 'order-2',
      orderId: 'KQ-000002',
      partId: 'part-2',
      partName: 'Hydraulic Pump',
      partNumber: 'HYD-002',
      quantity: 10,
      orderType: OrderType.RESTOCK,
      status: OrderStatus.COMPLETED,
      requestedBy: 'Mary Wanjiku',
      orderDate: '2025-07-25T10:30:00.000Z',
      completedDate: '2025-07-26T14:00:00.000Z',
      notes: 'Restocking low inventory items'
    },
    {
      id: 'order-3',
      orderId: 'KQ-000003',
      partId: 'part-4',
      partName: 'Landing Gear Strut',
      partNumber: 'LG-004',
      quantity: 3,
      orderType: OrderType.RESTOCK,
      status: OrderStatus.PENDING,
      requestedBy: 'Peter Mwangi',
      orderDate: '2025-07-26T12:15:00.000Z',
      expectedDate: '2025-08-05T12:00:00.000Z',
      notes: 'Critical component - expedite delivery'
    }
  ]
};

// Mock data for MRO Tasks Page
export const mockMROTasksData = {
  tasks: [
    {
      id: 'task-1',
      taskId: 'MRO-0001',
      title: 'Engine Maintenance - Boeing 787',
      aircraftRegistration: '5Y-KQA',
      assignedEngineer: 'Peter Mwangi',
      description: 'Routine engine inspection and component replacement',
      maintenanceDate: '2025-07-28T06:00:00.000Z',
      estimatedDuration: 8,
      status: TaskStatus.IN_PROGRESS,
      priority: 'High' as const,
      partsUsed: [
        { partId: 'part-1', partNumber: 'ENG-001', quantity: 2 }
      ],
      createdDate: '2025-07-26T09:00:00.000Z'
    },
    {
      id: 'task-2',
      taskId: 'MRO-0002',
      title: 'Hydraulic System Check',
      aircraftRegistration: '5Y-KQB',
      assignedEngineer: 'Sarah Njeri',
      description: 'Hydraulic system pressure test and seal replacement',
      maintenanceDate: '2025-07-29T08:00:00.000Z',
      estimatedDuration: 4,
      status: TaskStatus.DELAYED,
      priority: 'Medium' as const,
      partsUsed: [],
      createdDate: '2025-07-25T15:00:00.000Z'
    },
    {
      id: 'task-3',
      taskId: 'MRO-0003',
      title: 'Avionics Update',
      aircraftRegistration: '5Y-KQC',
      assignedEngineer: 'David Ochieng',
      description: 'Navigation system software update and calibration',
      maintenanceDate: '2025-07-30T10:00:00.000Z',
      estimatedDuration: 6,
      status: TaskStatus.COMPLETED,
      priority: 'Low' as const,
      partsUsed: [
        { partId: 'part-3', partNumber: 'AVI-003', quantity: 1 }
      ],
      createdDate: '2025-07-24T13:30:00.000Z'
    }
  ],
  engineers: ['Peter Mwangi', 'Sarah Njeri', 'David Ochieng', 'Grace Mutua', 'James Kiprotich'],
  aircraft: ['5Y-KQA', '5Y-KQB', '5Y-KQC', '5Y-KQD', '5Y-KQE', '5Y-KQF']
};

// Mock data for Analytics Page
export const mockAnalyticsData = {
  inventoryMetrics: {
    totalValue: 2500000,
    turnoverRate: 4.2,
    stockAccuracy: 99.1,
    avgLeadTime: 7.5
  },
  orderMetrics: {
    totalOrders: 156,
    completionRate: 94.2,
    avgProcessingTime: 2.3,
    urgentOrders: 8
  },
  mroMetrics: {
    activeTasks: 12,
    completedTasks: 89,
    avgTaskDuration: 6.8,
    onTimeCompletion: 91.5
  },
  costAnalysis: [
    { month: 'Jan', cost: 180000, budget: 200000 },
    { month: 'Feb', cost: 165000, budget: 200000 },
    { month: 'Mar', cost: 195000, budget: 200000 },
    { month: 'Apr', cost: 175000, budget: 200000 },
    { month: 'May', cost: 210000, budget: 200000 },
    { month: 'Jun', cost: 185000, budget: 200000 }
  ],
  partUsageTrend: [
    { date: '2025-07-01', usage: 45 },
    { date: '2025-07-08', usage: 52 },
    { date: '2025-07-15', usage: 68 },
    { date: '2025-07-22', usage: 71 },
    { date: '2025-07-26', usage: 63 }
  ],
  topUsedParts: [
    { partNumber: 'ENG-001', name: 'Turbine Blade', usage: 25 },
    { partNumber: 'HYD-002', name: 'Hydraulic Pump', usage: 18 },
    { partNumber: 'FUEL-005', name: 'Fuel Injection Nozzle', usage: 15 },
    { partNumber: 'AVI-003', name: 'Navigation Display', usage: 12 },
    { partNumber: 'LG-004', name: 'Landing Gear Strut', usage: 8 }
  ]
};

// Mock data for Settings Page
export const mockSettingsData = {
  userPreferences: {
    theme: Theme.DARK,
    language: 'en',
    timeZone: 'Africa/Nairobi',
    dateFormat: 'DD/MM/YYYY',
    currency: 'KES'
  },
  notificationSettings: {
    emailNotifications: true,
    lowStockAlerts: true,
    orderUpdates: true,
    mroNotifications: false,
    systemAlerts: true
  },
  systemDefaults: {
    defaultMinimumStock: 5,
    autoReorderThreshold: 3,
    defaultOrderType: OrderType.ISSUE,
    sessionTimeout: 30
  }
};

// Mock data for File Upload
export const mockFileUploadData = {
  uploadHistory: [
    {
      id: 'upload-1',
      fileName: 'inventory_update_july.xlsx',
      fileSize: 245760,
      fileType: FileType.EXCEL,
      uploadDate: '2025-07-26T10:30:00.000Z',
      status: 'imported' as const,
      rowCount: 150,
      errors: []
    },
    {
      id: 'upload-2',
      fileName: 'parts_catalog.csv',
      fileSize: 512000,
      fileType: FileType.CSV,
      uploadDate: '2025-07-25T14:15:00.000Z',
      status: 'error' as const,
      rowCount: 200,
      errors: ['Invalid part number format in row 45', 'Missing category in row 78']
    }
  ]
};