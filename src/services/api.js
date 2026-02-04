const BASE_URL = 'https://smiufyp.vercel.app';

export const adminLogin = async (data) => {
  try {
    const response = await fetch(`${BASE_URL}/api/admin/adminLogin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Login failed');
    }

    return await response.json();
  } catch (error) {
    console.error('Error during admin login:', error);
    throw error;
  }
};

export const verifyOTP = async (data) => {
  try {
    const response = await fetch(`${BASE_URL}/api/admin/verifyOTP`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'OTP verification failed');
    }

    return await response.json();
  } catch (error) {
    console.error('Error during OTP verification:', error);
    throw error;
  }
};

export const getAllUsers = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/user/getAllUsers`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to fetch users');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching all users:', error);
    throw error;
  }
};

export const createDriver = async (data) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/user/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to create driver');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating driver:', error);
    throw error;
  }
};

export const getFuelPrices = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/fuelPrice/getFuelPrices`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to fetch fuel prices');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching fuel prices:', error);
    throw error;
  }
};

export const createFuelPrice = async (data) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/fuelPrice/createFuelPrice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to create fuel price');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating fuel price:', error);
    throw error;
  }
};

export const updateFuelPrice = async (data) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/fuelPrice/updateFuelPrice`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to update fuel price');
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating fuel price:', error);
    throw error;
  }
};

export const getFeedbacks = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/feedback/getfeedbacks`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to fetch feedbacks');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    throw error;
  }
};

export const getAllVehicles = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/vehicle/allVehicles`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to fetch vehicles');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching all vehicles:', error);
    throw error;
  }
};

export const getAllRides = async (status = 'pending') => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/ride/getAllRides?status=${encodeURIComponent(status)}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to fetch rides');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching rides:', error);
    throw error;
  }
};

export const createRide = async (data) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/ride/createRide`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to create ride');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating ride:', error);
    throw error;
  }
};

export const assignRide = async (rideId, userId) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/ride/assignRide`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ rideId, userId }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to assign ride');
    }

    return await response.json();
  } catch (error) {
    console.error('Error assigning ride:', error);
    throw error;
  }
};

export const assignVehicle = async (userId, vehicleId) => {
  try {
    const token = localStorage.getItem('accessToken');
    const response = await fetch(`${BASE_URL}/api/admin/vehicle/assignVehicle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ userId, vehicleId }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to assign vehicle');
    }

    return await response.json();
  } catch (error) {
    console.error('Error assigning vehicle:', error);
    throw error;
  }
};


