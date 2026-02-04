import React, { useState, useEffect } from 'react';
import Card from './Card';
import UserList from './UserList';
import { getAllUsers, getFuelPrices, getFeedbacks } from '../services/api';

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

const Dashboard = () => {
    const [totalUsers, setTotalUsers] = useState(0);
    const [fuels, setFuels] = useState([]);
    const [feedbacks, setFeedbacks] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const usersResponse = await getAllUsers();
                setTotalUsers(usersResponse.data.length);

                const fuelsResponse = await getFuelPrices();
                setFuels(fuelsResponse.data);

                const feedbacksResponse = await getFeedbacks();
                setFeedbacks(feedbacksResponse.data);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="dashboard">
            <div className="dashboard-content">
                <div style={{flex: 3}}>
                    <div className="cards-container">
                        <Card title="Total Signups" value={totalUsers} />
                        <Card title="Total Vehicle" value={totalUsers} />
                        <Card title="Routes" value={totalUsers} />
                        <Card title="Daily Users" value={totalUsers} />
                    </div>
                    <div className="fuels-section">
                        <h2>Available Fuels</h2>
                        <div className="cards-container">
                            {fuels.map(fuel => (
                                <div key={fuel._id} className="card" style={{ backgroundColor: fuel.color.toLowerCase() }}>
                                    <h3>{fuel.name}</h3>
                                    <p>Price: ${fuel.fuelPrice}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="feedbacks-section">
                        <h2>Customer Feedbacks</h2>
                        <div className="feedback-list">
                            {feedbacks.map(feedback => (
                                <div key={feedback._id} className="card feedback-card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                        <h3 style={{ margin: 0 }}>{feedback.name || 'Anonymous'}</h3>
                                        <span style={{ fontSize: '0.9em', color: '#777' }}>{formatDate(feedback.createdAt)}</span>
                                    </div>
                                    <p style={{ margin: 0 }}>{feedback.feedback}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <UserList />
            </div>
        </div>
    );
};

export default Dashboard;
