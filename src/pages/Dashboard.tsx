import React from 'react';
import { SalesFunnel } from '../components/funnel/SalesFunnel';
import { KPIDashboard } from '../components/dashboard/KPIDashboard';
import { useDashboardStore } from '../store/dashboardStore';

export const DashboardPage: React.FC = () => {
  const { selectedStage } = useDashboardStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-900 text-white shadow-lg">
        <div className="max-w-[1800px] mx-auto px-8 py-6">
          <h1 className="text-3xl font-bold">Sales Factory RevOps Dashboard</h1>
          <p className="text-primary-200 mt-1">
            End-to-end sales process analytics and performance tracking
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Center - Funnel */}
          <div
            className={`transition-all duration-300 ${
              selectedStage !== null ? 'col-span-5' : 'col-span-7'
            }`}
          >
            <div className="bg-white rounded-lg shadow-md p-8">
              <SalesFunnel />
            </div>
          </div>

          {/* Right - KPIs */}
          <div
            className={`transition-all duration-300 ${
              selectedStage !== null ? 'col-span-7' : 'col-span-5'
            }`}
          >
            <div className="space-y-6">
              <KPIDashboard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
