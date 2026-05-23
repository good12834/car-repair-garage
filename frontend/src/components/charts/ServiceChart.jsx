import React, { useState } from 'react'
import { Pie, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const ServiceChart = ({ data = [] }) => {
  const [chartType, setChartType] = useState('pie')
  const [timeRange, setTimeRange] = useState('month')

  // Default data if no data provided
  const defaultData = [
    { service: 'Oil Change', count: 45, revenue: 6750, color: '#0d6efd' },
    { service: 'Brake Service', count: 28, revenue: 11200, color: '#198754' },
    { service: 'Tire Rotation', count: 32, revenue: 3200, color: '#fd7e14' },
    { service: 'Engine Repair', count: 18, revenue: 12600, color: '#dc3545' },
    { service: 'AC Service', count: 22, revenue: 6600, color: '#6f42c1' },
    { service: 'Transmission', count: 12, revenue: 9600, color: '#20c997' },
    { service: 'Battery Replacement', count: 25, revenue: 5000, color: '#ffc107' },
    { service: 'Other Services', count: 15, revenue: 4500, color: '#6c757d' },
  ]

  const chartData = data.length > 0 ? data : defaultData

  // Bootstrap color palette
  const bootstrapColors = [
    '#0d6efd', '#198754', '#fd7e14', '#dc3545',
    '#6f42c1', '#20c997', '#ffc107', '#6c757d',
    '#0dcaf0', '#6610f2', '#d63384', '#8B4513'
  ]

  const getChartData = (view = 'count') => {
    return {
      labels: chartData.map(item => item.service),
      datasets: [
        {
          label: view === 'count' ? 'Service Count' : 'Revenue ($)',
          data: chartData.map(item => view === 'count' ? item.count : item.revenue),
          backgroundColor: chartData.map((item, index) => 
            item.color || `${bootstrapColors[index % bootstrapColors.length]}80`
          ),
          borderColor: chartData.map((item, index) => 
            item.color || bootstrapColors[index % bootstrapColors.length]
          ),
          borderWidth: 2,
          borderAlign: 'inner',
        },
      ],
    }
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 11,
            weight: '500'
          },
          generateLabels: (chart) => {
            const datasets = chart.data.datasets;
            return chart.data.labels.map((label, i) => {
              const value = datasets[0].data[i];
              const total = datasets[0].data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              
              return {
                text: `${label}: ${value} (${percentage}%)`,
                fillStyle: datasets[0].backgroundColor[i],
                strokeStyle: datasets[0].borderColor[i],
                lineWidth: 2,
                pointStyle: 'circle',
                hidden: false,
                index: i
              };
            });
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1f2937',
        bodyColor: '#4b5563',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            
            if (context.dataset.label.includes('Revenue')) {
              return [
                `${label}: $${value.toLocaleString()}`,
                `Percentage: ${percentage}%`
              ];
            }
            
            return [
              `${label}: ${value} appointments`,
              `Percentage: ${percentage}%`
            ];
          }
        }
      }
    },
    cutout: chartType === 'doughnut' ? '50%' : '0%',
  }

  // Calculate statistics
  const totalServices = chartData.reduce((sum, item) => sum + item.count, 0)
  const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0)
  const mostPopularService = chartData.reduce((max, item) => item.count > max.count ? item : max)
  const highestRevenueService = chartData.reduce((max, item) => item.revenue > max.revenue ? item : max)

  const ChartComponent = chartType === 'pie' ? Pie : Doughnut

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body d-flex flex-column">
        {/* Header */}
        <div className="row align-items-center mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 rounded-2 p-2 me-3">
                <i className="fas fa-chart-pie text-primary fs-5"></i>
              </div>
              <div>
                <h3 className="h5 mb-1 fw-bold text-dark">Services Distribution</h3>
                <p className="text-muted mb-0">Service performance analytics</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="d-flex flex-wrap justify-content-md-end gap-2">
              {/* Chart Type Selector */}
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="form-select form-select-sm w-auto"
              >
                <option value="pie">Pie Chart</option>
                <option value="doughnut">Doughnut Chart</option>
              </select>

              {/* Time Range Selector */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="form-select form-select-sm w-auto"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-lg-3">
            <div className="card bg-primary bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-primary mb-1">Total Services</h6>
                    <h4 className="fw-bold text-dark mb-0">{totalServices}</h4>
                  </div>
                  <div className="bg-primary bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-tools text-primary"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card bg-success bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-success mb-1">Total Revenue</h6>
                    <h4 className="fw-bold text-dark mb-0">
                      ${totalRevenue.toLocaleString()}
                    </h4>
                  </div>
                  <div className="bg-success bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-dollar-sign text-success"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card bg-warning bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-warning mb-1">Most Popular</h6>
                    <h6 className="fw-bold text-dark mb-0 text-truncate">
                      {mostPopularService.service}
                    </h6>
                  </div>
                  <div className="bg-warning bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-star text-warning"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card bg-info bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-info mb-1">Highest Revenue</h6>
                    <h6 className="fw-bold text-dark mb-0 text-truncate">
                      {highestRevenueService.service}
                    </h6>
                  </div>
                  <div className="bg-info bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-trophy text-info"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart and Details */}
        <div className="row g-4 flex-grow-1">
          <div className="col-lg-7">
            <div className="position-relative" style={{ height: '300px' }}>
              <ChartComponent data={getChartData('count')} options={options} />
            </div>
          </div>
          
          <div className="col-lg-5">
            <div className="card border-0 bg-light h-100">
              <div className="card-body">
                <h6 className="card-title fw-bold mb-3">Service Details</h6>
                <div className="table-responsive">
                  <table className="table table-sm table-borderless mb-0">
                    <thead>
                      <tr>
                        <th className="text-muted small fw-normal">Service</th>
                        <th className="text-muted small fw-normal text-end">Count</th>
                        <th className="text-muted small fw-normal text-end">Revenue</th>
                        <th className="text-muted small fw-normal text-end">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chartData.map((item, index) => {
                        const percentage = ((item.count / totalServices) * 100).toFixed(1)
                        return (
                          <tr key={index}>
                            <td>
                              <div className="d-flex align-items-center">
                                <div 
                                  className="rounded-circle me-2" 
                                  style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: item.color || bootstrapColors[index % bootstrapColors.length]
                                  }}
                                ></div>
                                <span className="small">{item.service}</span>
                              </div>
                            </td>
                            <td className="text-end small fw-medium">{item.count}</td>
                            <td className="text-end small text-success fw-medium">
                              ${item.revenue.toLocaleString()}
                            </td>
                            <td className="text-end small text-muted">{percentage}%</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                
                {/* Revenue Chart Toggle */}
                <div className="mt-4 pt-3 border-top">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="revenueView"
                      onChange={(e) => {
                        // Toggle between count and revenue view
                        const newData = getChartData(e.target.checked ? 'revenue' : 'count')
                        // In a real app, you'd update the chart data state
                        console.log('Switched to:', e.target.checked ? 'revenue' : 'count')
                      }}
                    />
                    <label className="form-check-label small text-muted" htmlFor="revenueView">
                      Show Revenue Distribution
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="mt-4 pt-3 border-top">
          <h6 className="fw-bold mb-3">Quick Insights</h6>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted small">Avg. Revenue per Service:</span>
                <strong className="text-dark small">
                  ${(totalRevenue / totalServices).toFixed(0)}
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted small">Top 3 Services Share:</span>
                <strong className="text-dark small">
                  {((chartData.slice(0, 3).reduce((sum, item) => sum + item.count, 0) / totalServices) * 100).toFixed(1)}%
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted small">Most Profitable Service:</span>
                <strong className="text-success small">
                  ${Math.max(...chartData.map(item => item.revenue / item.count)).toFixed(0)}/service
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted small">Service Diversity:</span>
                <strong className="text-dark small">
                  {chartData.length} different services
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .card {
          border-radius: 0.75rem;
        }
        
        .card-body {
          padding: 1.5rem;
        }
        
        .table-responsive {
          max-height: 250px;
          overflow-y: auto;
        }
        
        .table-sm td {
          padding: 0.5rem 0.25rem;
        }
      `}</style>
    </div>
  )
}

export default ServiceChart