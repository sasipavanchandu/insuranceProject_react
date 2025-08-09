import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AgentDashboardComponent.css'; // Add CSS for styling

interface Customer {
  name: string;
  contact: string;
  policies: Policy[];
}

interface Policy {
  policyNumber: string;
  policyType: string;
  startDate: string;
  endDate: string;
  premiumAmount: number;
  lastPaymentDate: string;
  status: string; // Active or Lapsed
}

const AgentDashboardComponent: React.FC = () => {
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalPolicies, setTotalPolicies] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch data from API (replace with your API endpoint)
        const response = await axios.get<{
          customers: Customer[];
          policies: Policy[];
          totalPremium: number;
        }>('/api/agent/dashboard');
        const { customers, policies, totalPremium } = response.data;

        // Calculate metrics
        setTotalCustomers(customers.length);
        setTotalPolicies(policies.length);
        setTotalProfit(totalPremium * 0.05);

        // Process customer data
        const processedCustomers = customers.map((customer: any) => ({
          ...customer,
          policies: customer.policies.map((policy: any) => ({
            ...policy,
            status: calculatePolicyStatus(policy.lastPaymentDate),
          })),
        }));

        setCustomers(processedCustomers);
      } catch (err) {
        setError('Failed to fetch dashboard data. Please try again.');
      }
    };

    fetchDashboardData();
  }, []);

  const calculatePolicyStatus = (lastPaymentDate: string): string => {
    const lastPayment = new Date(lastPaymentDate);
    const today = new Date();
    const diffInDays = Math.floor((today.getTime() - lastPayment.getTime()) / (1000 * 60 * 60 * 24));
    return diffInDays > 30 ? 'Lapsed' : 'Active';
  };

  return (
    <div className="dashboard-container">
      <h2>Agent Dashboard</h2>
      {error && <p className="error-message">{error}</p>}
      <div className="metrics">
        <div className="metric-card">
          <h3>Total Customers</h3>
          <p>{totalCustomers}</p>
        </div>
        <div className="metric-card">
          <h3>Total Policies (Current Year)</h3>
          <p>{totalPolicies}</p>
        </div>
        <div className="metric-card">
          <h3>Total Profit (Current Year)</h3>
          <p>${totalProfit.toFixed(2)}</p>
        </div>
      </div>

      <h3>Customer List</h3>
      <div className="customer-list">
        {customers.map((customer, index) => (
          <div key={index} className="customer-card">
            <h4>{customer.name}</h4>
            <p>Contact: {customer.contact}</p>
            <h5>Policies:</h5>
            <ul>
              {customer.policies.map((policy, idx) => (
                <li key={idx}>
                  <p>Policy Number: {policy.policyNumber}</p>
                  <p>Policy Type: {policy.policyType}</p>
                  <p>Start Date: {policy.startDate}</p>
                  <p>End Date: {policy.endDate}</p>
                  <p>Premium Amount: ${policy.premiumAmount}</p>
                  <p>Last Payment Date: {policy.lastPaymentDate}</p>
                  <p>Status: {policy.status}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentDashboardComponent;