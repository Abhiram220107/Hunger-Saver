import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  doc, 
  updateDoc, 
  orderBy, 
  getDoc, 
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db, auth } from '../config/firebase';
import { DonationData, CommunityRequest, TaskItem, UserData, UserStatus } from '../types';

export const donationsCol = collection(db, 'donations');
export const requestsCol = collection(db, 'community_requests');
export const usersCol = collection(db, 'users');

const API_BASE = 'https://hungrysaver.onrender.com';

const getIdToken = async (): Promise<string | null> => {
  try {
    return (await auth.currentUser?.getIdToken()) || null;
  } catch {
    return null;
  }
};

/**
 * Submit a new donation
 */
export const submitDonation = async (data: Omit<DonationData, 'id' | 'createdAt' | 'status'>): Promise<string> => {
  try {
    const token = await getIdToken();
    if (token) {
      try {
        const response = await fetch(`${API_BASE}/api/donations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            ...data,
            location: (data as any).location || data.location_lowercase,
          })
        });
        if (response.ok) {
          const resJson = await response.json();
          const docId = resJson.data?.id || resJson.id;
          if (docId) {
            console.log('✅ Donation submitted via Render API:', docId);
            return docId;
          }
        }
      } catch (err) {
        console.warn('Render API donation call error, trying Firestore fallback:', err);
      }
    }

    const docData = {
      ...data,
      location_lowercase: (data.location_lowercase || '').toLowerCase().trim(),
      status: 'pending',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(donationsCol, docData);
    console.log('✅ Donation created in Firestore:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error creating donation:', error);
    throw new Error('Failed to submit donation. Please try again.');
  }
};

/**
 * Submit a new community request
 */
export const submitCommunityRequest = async (data: Omit<CommunityRequest, 'id' | 'createdAt' | 'status'>): Promise<string> => {
  try {
    const token = await getIdToken();
    if (token) {
      try {
        const response = await fetch(`${API_BASE}/api/community-requests`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            initiative: data.initiative,
            location: (data.location || '').toLowerCase().trim(),
            address: data.address,
            beneficiaryName: data.beneficiaryName,
            beneficiaryContact: data.beneficiaryContact,
            description: data.description,
            urgency: data.urgency || 'medium',
            details: data.details || {}
          })
        });

        if (response.ok) {
          const resJson = await response.json();
          const docId = resJson.data?.id || resJson.id;
          if (docId) {
            console.log('✅ Community request submitted via Render API:', docId);
            return docId;
          }
        } else {
          const errJson = await response.json().catch(() => ({}));
          console.warn('Render API community request response error:', errJson);
        }
      } catch (err) {
        console.warn('Render API community request error, trying Firestore fallback:', err);
      }
    }

    const docData = {
      ...data,
      location: data.location,
      location_lowercase: (data.location || '').toLowerCase().trim(),
      status: 'pending',
      createdAt: Timestamp.now()
    };
    const docRef = await addDoc(requestsCol, docData);
    console.log('✅ Community request created in Firestore:', docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error('Error creating request:', error);
    throw new Error(error.message || 'Failed to submit request. Please try again.');
  }
};

/**
 * Real-time listener for a user's donations
 */
export const subscribeToUserDonations = (userId: string, callback: (donations: DonationData[]) => void) => {
  const q = query(
    donationsCol,
    where('userId', '==', userId)
  );

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    })) as DonationData[];
    
    // Sort in memory by createdAt descending
    list.sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });

    callback(list);
  }, (err) => {
    console.error('Error listening to user donations:', err);
  });
};

/**
 * Real-time listener for a user's community requests
 */
export const subscribeToUserRequests = (userId: string, callback: (requests: CommunityRequest[]) => void) => {
  const q = query(
    requestsCol,
    where('userId', '==', userId)
  );

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    })) as CommunityRequest[];

    list.sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });

    callback(list);
  }, (err) => {
    console.error('Error listening to user requests:', err);
  });
};

/**
 * Real-time listener for approved community requests (for Donors to browse and claim)
 */
export const subscribeToApprovedCommunityRequests = (callback: (requests: CommunityRequest[]) => void) => {
  const q = query(
    requestsCol,
    where('status', '==', 'APPROVED_BY_VOLUNTEER')
  );

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    })) as CommunityRequest[];

    list.sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });

    callback(list);
  }, (err) => {
    console.error('Error listening to approved requests:', err);
  });
};

/**
 * Donor claims an approved community request
 */
export const claimCommunityRequest = async (
  requestId: string,
  donorId: string,
  donorName: string,
  donorContact: string,
  donorAddress: string,
  donorNotes?: string
): Promise<void> => {
  try {
    const token = await getIdToken();
    if (token) {
      try {
        const response = await fetch(`${API_BASE}/api/community-requests/${requestId}/donor-claim`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            donorAddress,
            notes: donorNotes || '',
            donorName,
            donorContact
          })
        });
        if (response.ok) {
          console.log('✅ Request claimed successfully via Render API:', requestId);
          return;
        }
      } catch (err) {
        console.warn('Render API claim error, falling back to Firestore:', err);
      }
    }

    const reqRef = doc(db, 'community_requests', requestId);
    await updateDoc(reqRef, {
      status: 'DONOR_CLAIMED',
      donorId,
      donorName,
      donorContact,
      donorAddress,
      donorNotes: donorNotes || '',
      claimedAt: Timestamp.now()
    });
    console.log('✅ Request claimed successfully in Firestore:', requestId);
  } catch (error) {
    console.error('Error claiming request:', error);
    throw new Error('Failed to claim community request.');
  }
};

/**
 * Real-time listener for tasks in a volunteer's city
 */
export const subscribeToVolunteerTasks = (location: string, callback: (tasks: TaskItem[]) => void) => {
  const normalizedLoc = (location || '').toLowerCase().trim();

  const donationsQuery = query(
    donationsCol,
    where('location_lowercase', '==', normalizedLoc)
  );

  const requestsQuery = query(
    requestsCol,
    where('location_lowercase', '==', normalizedLoc)
  );

  let donations: TaskItem[] = [];
  let requests: TaskItem[] = [];

  const updateCombined = () => {
    const combined = [...donations, ...requests].sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });
    callback(combined);
  };

  const unsubDonations = onSnapshot(donationsQuery, (snapshot) => {
    donations = snapshot.docs.map(d => {
      const data = d.data();
      return {
        id: d.id,
        taskType: 'donation' as const,
        initiative: data.initiative,
        location: data.location_lowercase,
        address: data.address,
        status: data.status,
        createdAt: data.createdAt,
        donorName: data.donorName,
        donorContact: data.donorContact,
        description: data.description,
        details: data.details,
        assignedTo: data.volunteerId,
        volunteerName: data.volunteerName,
        volunteerContact: data.volunteerContact,
        hostel: data.hostel,
        imageUrl: data.imageUrl,
      };
    });
    updateCombined();
  });

  const unsubRequests = onSnapshot(requestsQuery, (snapshot) => {
    requests = snapshot.docs.map(d => {
      const data = d.data();
      return {
        id: d.id,
        taskType: 'request' as const,
        initiative: data.initiative,
        location: data.location_lowercase,
        address: data.address,
        status: data.status,
        createdAt: data.createdAt,
        beneficiaryName: data.beneficiaryName,
        beneficiaryContact: data.beneficiaryContact,
        description: data.description,
        details: data.details,
        assignedTo: data.volunteerId,
        volunteerName: data.volunteerName,
        volunteerContact: data.volunteerContact,
        urgency: data.urgency,
      };
    });
    updateCombined();
  });

  return () => {
    unsubDonations();
    unsubRequests();
  };
};

/**
 * Update donation status
 */
export const updateDonationStatus = async (
  donationId: string, 
  status: string, 
  additionalData: Record<string, any> = {}
) => {
  try {
    const docRef = doc(db, 'donations', donationId);
    await updateDoc(docRef, {
      status,
      updatedAt: Timestamp.now(),
      ...additionalData
    });
    console.log(`✅ Donation ${donationId} status updated to ${status}`);
  } catch (error) {
    console.error('Error updating donation status:', error);
    throw new Error('Failed to update task status.');
  }
};

/**
 * Update community request workflow status (for volunteer validation)
 */
export const updateCommunityRequestStatus = async (
  requestId: string,
  status: string,
  additionalData: Record<string, any> = {}
) => {
  try {
    const token = await getIdToken();
    if (token) {
      let endpoint = '';
      let body: any = undefined;

      if (status === 'VOLUNTEER_ACCEPTED') {
        endpoint = `/${requestId}/accept`;
      } else if (status === 'REACHED_COMMUNITY') {
        endpoint = `/${requestId}/mark-reached`;
      } else if (status === 'APPROVED_BY_VOLUNTEER') {
        endpoint = `/${requestId}/decision`;
        body = { decision: 'approve', notes: additionalData.decisionNotes || 'Approved by volunteer' };
      } else if (status === 'REJECTED_BY_VOLUNTEER') {
        endpoint = `/${requestId}/decision`;
        body = { decision: 'reject', notes: additionalData.rejectionReason || 'Rejected by volunteer' };
      }

      if (endpoint) {
        try {
          const res = await fetch(`${API_BASE}/api/community-requests${endpoint}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            ...(body ? { body: JSON.stringify(body) } : {})
          });
          if (res.ok) {
            console.log(`✅ Community request ${requestId} updated to ${status} via Render API`);
            return;
          }
        } catch (apiErr) {
          console.warn('Render API status call error, trying Firestore fallback:', apiErr);
        }
      }
    }

    const docRef = doc(db, 'community_requests', requestId);
    await updateDoc(docRef, {
      status,
      updatedAt: Timestamp.now(),
      ...additionalData
    });
    console.log(`✅ Community request ${requestId} updated to ${status}`);
  } catch (error: any) {
    console.error('Error updating community request:', error);
    throw new Error(error.message || 'Failed to update community request.');
  }
};

/**
 * Admin: Fetch Pending Volunteers for Approval
 */
export const subscribeToPendingVolunteers = (callback: (volunteers: UserData[]) => void) => {
  const q = query(
    usersCol,
    where('userType', '==', 'volunteer'),
    where('status', '==', 'pending')
  );

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      uid: d.id,
      ...d.data()
    })) as UserData[];

    callback(list);
  }, (err) => {
    console.error('Error fetching pending volunteers:', err);
  });
};

/**
 * Admin: Approve / Reject Volunteer
 */
export const updateVolunteerStatus = async (
  uid: string, 
  status: 'approved' | 'rejected', 
  reason?: string
) => {
  try {
    const userDoc = doc(db, 'users', uid);
    const updatePayload: Record<string, any> = {
      status,
      updatedAt: Timestamp.now()
    };
    if (status === 'approved') {
      updatePayload.approvedAt = Timestamp.now();
    } else if (status === 'rejected') {
      updatePayload.rejectedAt = Timestamp.now();
      if (reason) updatePayload.rejectionReason = reason;
    }

    await updateDoc(userDoc, updatePayload);
    console.log(`✅ Volunteer ${uid} status set to ${status}`);
  } catch (error) {
    console.error('Error updating volunteer approval status:', error);
    throw new Error('Failed to update volunteer status.');
  }
};

/**
 * Admin: Real-time listener for all users
 */
export const subscribeToAllUsers = (callback: (users: UserData[]) => void) => {
  return onSnapshot(usersCol, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      uid: d.id,
      ...d.data()
    })) as UserData[];
    callback(list);
  });
};

/**
 * Admin: Real-time listener for all platform donations
 */
export const subscribeToAllDonations = (callback: (donations: DonationData[]) => void) => {
  return onSnapshot(donationsCol, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    })) as DonationData[];
    list.sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });
    callback(list);
  });
};

/**
 * Admin: Real-time listener for all community requests
 */
export const subscribeToAllCommunityRequests = (callback: (requests: CommunityRequest[]) => void) => {
  return onSnapshot(requestsCol, (snapshot) => {
    const list = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data()
    })) as CommunityRequest[];
    list.sort((a, b) => {
      const aTime = a.createdAt?.toDate?.() ? a.createdAt.toDate().getTime() : 0;
      const bTime = b.createdAt?.toDate?.() ? b.createdAt.toDate().getTime() : 0;
      return bTime - aTime;
    });
    callback(list);
  });
};
