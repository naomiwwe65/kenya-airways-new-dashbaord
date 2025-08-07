// Mock data for MRO Job Tracker and Task Table

// Job status and progress enums for MRO components
export enum JobStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress', 
  COMPLETED = 'Completed',
  ON_HOLD = 'On Hold',
  CANCELLED = 'Cancelled'
}

export enum FinanceSharing {
  YES = 'Yes',
  NO = 'No'
}

export enum Progress {
  CLOSED = 'CLOSED',
  WIP = 'WIP',
  ON_PROGRESS = 'ON PROGRESS', 
  PENDING = 'PENDING'
}

export enum Category {
  ENGINE_COMPONENTS = 'Engine Components',
  HYDRAULIC_SYSTEMS = 'Hydraulic Systems',
  AVIONICS = 'Avionics',
  LANDING_GEAR = 'Landing Gear',
  FUEL_SYSTEMS = 'Fuel Systems',
  OTHER = 'Other'
}

export enum Subcategory {
  MAIN = 'MAIN',
  SHOP = 'SHOP', 
  LAB = 'LAB'
}

export const mockRootProps = {
  user: {
    id: 'user-1',
    name: 'John Kamau',
    email: 'john.kamau@kenyaairways.com',
    role: 'MRO Engineer' as const
  },
  currentDate: '2025-07-26T00:00:00.000Z'
};

export const mockQuery = {
  jobTrackerData: [
    {
      id: 'job-1',
      customer: 'Ethiopian Airlines',
      description: 'Engine overhaul and component replacement',
      part_number: 'ENG-7847-A',
      serial_number: 'SN-2024-001',
      lpo_date: '2025-06-15T00:00:00.000Z',
      lpo_number: 'LPO-2025-0156',
      ro_number: 'RO-ET-2025-089',
      kq_repair_order_date: '2025-06-20T00:00:00.000Z',
      job_card_no: 'JC-2025-0234',
      job_card_date: '2025-06-22T00:00:00.000Z',
      kq_works_order_wo_no: 'WO-KQ-2025-0145',
      kq_works_order_date: '2025-06-25T00:00:00.000Z',
      job_status: JobStatus.IN_PROGRESS,
      job_status_date: '2025-06-25T00:00:00.000Z',
      job_card_shared_with_finance: FinanceSharing.YES
    },
    {
      id: 'job-2', 
      customer: 'RwandAir',
      description: 'Landing gear hydraulic system repair',
      part_number: 'LG-4521-B',
      serial_number: 'SN-2024-002',
      lpo_date: '2025-07-01T00:00:00.000Z',
      lpo_number: 'LPO-2025-0178',
      ro_number: 'RO-WB-2025-067',
      kq_repair_order_date: '2025-07-05T00:00:00.000Z',
      job_card_no: 'JC-2025-0245',
      job_card_date: '2025-07-08T00:00:00.000Z',
      kq_works_order_wo_no: 'WO-KQ-2025-0156',
      kq_works_order_date: '2025-07-10T00:00:00.000Z',
      job_status: JobStatus.PENDING,
      job_status_date: '2025-07-10T00:00:00.000Z',
      job_card_shared_with_finance: FinanceSharing.NO
    }
  ],
  mroTasksData: [
    {
      id: 'task-1',
      customer: 'Kenya Airways',
      part_number: 'APU-9876-C',
      description: 'Auxiliary Power Unit maintenance',
      serial_number: 'SN-APU-001',
      date_delivered: '2025-07-15',
      work_requested: 'Complete overhaul and testing',
      progress: Progress.WIP,
      location: 'Hangar 2',
      expected_release_date: '2025-08-15',
      remarks: 'Awaiting specialized tools',
      category: Category.ENGINE_COMPONENTS,
      subcategory: Subcategory.MAIN
    },
    {
      id: 'task-2',
      customer: 'Precision Air',
      part_number: 'NAV-3456-D',
      description: 'Navigation system calibration',
      serial_number: 'SN-NAV-002',
      date_delivered: '2025-07-20',
      work_requested: 'Software update and calibration',
      progress: Progress.ON_PROGRESS,
      location: 'Avionics Shop',
      expected_release_date: '2025-07-30',
      remarks: 'Software update in progress',
      category: Category.AVIONICS,
      subcategory: Subcategory.SHOP
    },
    {
      id: 'task-3',
      customer: 'Air Tanzania',
      part_number: 'HYD-1234-E',
      description: 'Hydraulic pump repair',
      serial_number: 'SN-HYD-003',
      date_delivered: '2025-07-10',
      work_requested: 'Seal replacement and testing',
      progress: Progress.CLOSED,
      location: 'Component Shop',
      expected_release_date: '2025-07-25',
      remarks: 'Completed and tested successfully',
      category: Category.HYDRAULIC_SYSTEMS,
      subcategory: Subcategory.MAIN
    }
  ],
  availableParts: [
    {
      id: 'part-1',
      partNumber: 'ENG-7847-A',
      name: 'Engine Component',
      category: Category.ENGINE_COMPONENTS,
      quantity: 5
    },
    {
      id: 'part-2',
      partNumber: 'LG-4521-B', 
      name: 'Landing Gear Component',
      category: Category.LANDING_GEAR,
      quantity: 3
    },
    {
      id: 'part-3',
      partNumber: 'APU-9876-C',
      name: 'APU Component',
      category: Category.ENGINE_COMPONENTS,
      quantity: 2
    }
  ],
  customers: ['Kenya Airways', 'Ethiopian Airlines', 'RwandAir', 'Air Tanzania', 'Precision Air', 'Uganda Airlines'],
  engineers: ['John Kamau', 'Mary Wanjiku', 'Peter Ochieng', 'Grace Akinyi', 'David Mwangi'],
  aircraft: ['5Y-KYA', '5Y-KYB', '5Y-KYC', '5Y-KYD', '5Y-KYE', '5Y-KYF']
};