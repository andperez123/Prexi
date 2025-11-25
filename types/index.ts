export type UserRole = 'customer' | 'professional' | 'businessOwner' | 'admin';

export interface UserProfile {
    uid: string;
    email: string;
    role: UserRole;
    displayName?: string;
    photoURL?: string;
    city?: string;
    categories?: string[];
    onboardingCompleted?: boolean;
    createdAt: number;
}

export interface ProfessionalProfile {
    id: string;
    userId: string;
    businessId?: string;
    name: string;
    title: string;
    bio: string;
    categories: string[];
    tags: string[];
    licenseId?: string;
    photoUrl?: string;
    averageRating: number;
    isActive: boolean;
}

export interface BusinessProfile {
    id: string;
    ownerUserId: string;
    name: string;
    logoUrl?: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    description: string;
    categories: string[];
    averageRating: number;
    isActive: boolean;
}

export interface Service {
    id: string;
    professionalId: string;
    businessId?: string;
    name: string;
    description?: string;
    category: string;
    price: number;
    durationMinutes: number;
    isActive: boolean;
}
