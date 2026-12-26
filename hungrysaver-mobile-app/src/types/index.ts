export type UserRole = 'donor' | 'volunteer' | 'community' | 'admin';
export type UserStatus = 'pending' | 'approved' | 'rejected';

export interface UserData {
  uid: string;
  email: string;
  firstName: string;
  userType: UserRole;
  status: UserStatus;
  contactNumber?: string;
  location?: string;
  education?: string;
  createdAt?: any;
  approvedAt?: any;
  rejectionReason?: string;
}

export type DonationStatus = 'pending' | 'accepted' | 'picked' | 'delivered' | 'completed';

export interface DonationData {
  id?: string;
  userId: string;
  initiative: string;
  location_lowercase: string;
  address: string;
  donorName: string;
  donorContact: string;
  imageUrl?: string;
  hostel?: string;
  details: {
    // Annamitra Seva
    foodType?: 'veg' | 'non-veg';
    quantity?: string;
    preparationTime?: string;
    
    // Vidya Jyothi
    amount?: string;
    purpose?: 'fees' | 'books' | 'uniform';
    childName?: string;
    childAge?: string;
    childGrade?: string;
    
    // Suraksha Setu
    itemType?: 'clothing' | 'books' | 'groceries';
    itemQuantity?: string;
    condition?: 'new' | 'used';
    
    // PunarAsha
    itemCategory?: 'electronics' | 'furniture' | 'clothing';
    workingCondition?: boolean;
    
    // Raksha Jyothi
    emergencyType?: 'medical' | 'accident' | 'animal';
    urgencyLevel?: '1' | '2' | '3' | '4' | '5';
    
    // Jyothi Nilayam
    donationType?: 'full' | 'partial';
    donationAmount?: string;
    shelterPreference?: 'human' | 'animal' | 'both';
  };
  description: string;
  status: DonationStatus;
  createdAt: any;
  updatedAt?: any;
  volunteerId?: string;
  volunteerName?: string;
  volunteerContact?: string;
  expectedArrivalTime?: string;
  feedback?: string;
  feedbackImageUrl?: string;
  rating?: number;
}

export type CommunityRequestStatus = 
  | 'pending'                    // New request; visible to volunteers in same city
  | 'VOLUNTEER_ACCEPTED'         // Volunteer took the task
  | 'REACHED_COMMUNITY'          // Volunteer reached the address
  | 'APPROVED_BY_VOLUNTEER'      // Visible to all donors
  | 'REJECTED_BY_VOLUNTEER'      // Request closed
  | 'DONOR_CLAIMED'              // Donor claimed and committed support
  | 'completed';

export interface CommunityRequest {
  id?: string;
  userId: string;
  initiative: string;
  location: string;
  location_lowercase: string;
  address: string;
  beneficiaryName: string;
  beneficiaryContact: string;
  description: string;
  urgency: 'low' | 'medium' | 'high';
  status: CommunityRequestStatus;
  details?: {
    numberOfPeople?: string;
    dietaryRestrictions?: string;
    mealFrequency?: 'single' | 'daily';
    childName?: string;
    childAge?: string;
    schoolName?: string;
    className?: string;
    neededItems?: { fees: boolean; books: boolean; uniform: boolean };
    neededItemTypes?: string[];
    quantityRequired?: string;
    requestedItems?: string[];
    purpose?: 'resale' | 'reuse';
    quantityNeeded?: string;
    emergencyDescription?: string;
    peopleAnimalsAffected?: string;
    immediateNeeds?: string;
    shelterTypeNeeded?: 'human' | 'animal' | 'both';
    numberOfPeopleAnimals?: string;
    durationNeeded?: string;
  };
  volunteerId?: string;
  volunteerName?: string;
  volunteerContact?: string;
  donorId?: string;
  donorName?: string;
  donorContact?: string;
  donorAddress?: string;
  donorNotes?: string;
  createdAt: any;
  acceptedAt?: any;
  reachedAt?: any;
  decisionAt?: any;
  claimedAt?: any;
  deniedBy?: string;
  denialReason?: string;
  decisionNotes?: string;
}

export interface TaskItem {
  id: string;
  taskType: 'donation' | 'request';
  initiative: string;
  location: string;
  address: string;
  status: string;
  createdAt: any;
  donorName?: string;
  donorContact?: string;
  beneficiaryName?: string;
  beneficiaryContact?: string;
  description: string;
  details?: Record<string, any>;
  assignedTo?: string;
  volunteerName?: string;
  volunteerContact?: string;
  hostel?: string;
  imageUrl?: string;
  urgency?: 'low' | 'medium' | 'high';
}
