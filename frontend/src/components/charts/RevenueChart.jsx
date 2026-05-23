import React, { useState } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const RevenueChart = ({ data = [] }) => {
  const [timeRange, setTimeRange] = useState('monthly')
  const [chartView, setChartView] = useState('revenue')

  // Default data if no data provided
  const defaultData = [
    { month: 'Jan', revenue: 12500, profit: 8500, expenses: 4000, growth: 12 },
    { month: 'Feb', revenue: 11800, profit: 7800, expenses: 4000, growth: -5 },
    { month: 'Mar', revenue: 14200, profit: 9200, expenses: 5000, growth: 20 },
    { month: 'Apr', revenue: 13800, profit: 8800, expenses: 5000, growth: -3 },
    { month: 'May', revenue: 15600, profit: 10100, expenses: 5500, growth: 13 },
    { month: 'Jun', revenue: 14900, profit: 9400, expenses: 5500, growth: -4 },
    { month: 'Jul', revenue: 16800, profit: 10800, expenses: 6000, growth: 13 },
    { month: 'Aug', revenue: 17200, profit: 11200, expenses: 6000, growth: 2 },
    { month: 'Sep', revenue: 16100, profit: 10100, expenses: 6000, growth: -6 },
    { month: 'Oct', revenue: 18500, profit: 12000, expenses: 6500, growth: 15 },
    { month: 'Nov', revenue: 19200, profit: 12700, expenses: 6500, growth: 4 },
    { month: 'Dec', revenue: 21000, profit: 14000, expenses: 7000, growth: 9 },
  ]

  const chartData = data.length > 0 ? data : defaultData

  const getChartData = () => {
    const baseConfig = {
      labels: chartData.map(item => item.month),
      datasets: []
    }

    switch (chartView) {
      case 'revenue':
        baseConfig.datasets = [
          {
            label: 'Revenue',
            data: chartData.map(item => item.revenue),
            backgroundColor: 'rgba(13, 110, 253, 0.8)',
            borderColor: 'rgb(13, 110, 253)',
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
          }
        ]
        break

      case 'profit':
        baseConfig.datasets = [
          {
            label: 'Profit',
            data: chartData.map(item => item.profit || item.revenue * 0.7),
            backgroundColor: 'rgba(25, 135, 84, 0.8)',
            borderColor: 'rgb(25, 135, 84)',
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
          }
        ]
        break

      case 'comparison':
        baseConfig.datasets = [
          {
            label: 'Revenue',
            data: chartData.map(item => item.revenue),
            backgroundColor: 'rgba(13, 110, 253, 0.8)',
            borderColor: 'rgb(13, 110, 253)',
            borderWidth: 2,
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Profit',
            data: chartData.map(item => item.profit || item.revenue * 0.7),
            backgroundColor: 'rgba(25, 135, 84, 0.8)',
            borderColor: 'rgb(25, 135, 84)',
            borderWidth: 2,
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Expenses',
            data: chartData.map(item => item.expenses || item.revenue * 0.3),
            backgroundColor: 'rgba(220, 53, 69, 0.8)',
            borderColor: 'rgb(220, 53, 69)',
            borderWidth: 2,
            borderRadius: 4,
            borderSkipped: false,
          }
        ]
        break

      default:
        baseConfig.datasets = [
          {
            label: 'Revenue',
            data: chartData.map(item => item.revenue),
            backgroundColor: 'rgba(13, 110, 253, 0.8)',
            borderColor: 'rgb(13, 110, 253)',
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
          }
        ]
    }

    return baseConfig
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
            weight: '500'
          }
        }
      },
      title: {
        display: false,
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
            let label = context.dataset.label || ''
            if (label) {
              label += ': '
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
              }).format(context.parsed.y)
            }
            return label
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11
          },
          callback: function(value) {
            return new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0
            }).format(value)
          }
        }
      },
    },
  }

  // Calculate statistics
  const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0)
  const totalProfit = chartData.reduce((sum, item) => sum + (item.profit || item.revenue * 0.7), 0)
  const averageRevenue = totalRevenue / chartData.length
  const growthRate = chartData[chartData.length - 1]?.growth || 0

  const getGrowthIcon = (rate) => {
    if (rate > 0) return 'fas fa-arrow-up text-success'
    if (rate < 0) return 'fas fa-arrow-down text-danger'
    return 'fas fa-minus text-warning'
  }

  const getGrowthClass = (rate) => {
    if (rate > 0) return 'text-success'
    if (rate < 0) return 'text-danger'
    return 'text-warning'
  }

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body d-flex flex-column">
        {/* Header */}
        <div className="row align-items-center mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 rounded-2 p-2 me-3">
                <i className="fas fa-chart-bar text-primary fs-5"></i>
              </div>
              <div>
                <h3 className="h5 mb-1 fw-bold text-dark">Revenue Analytics</h3>
                <p className="text-muted mb-0">Financial performance overview</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="d-flex flex-wrap justify-content-md-end gap-2">
              {/* Time Range Selector */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="form-select form-select-sm w-auto"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>

              {/* Chart View Selector */}
              <select
                value={chartView}
                onChange={(e) => setChartView(e.target.value)}
                className="form-select form-select-sm w-auto"
              >
                <option value="revenue">Revenue</option>
                <option value="profit">Profit</option>
                <option value="comparison">Comparison</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card bg-primary bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-primary mb-1">Total Revenue</h6>
                    <h4 className="fw-bold text-dark mb-0">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0
                      }).format(totalRevenue)}
                    </h4>
                  </div>
                  <div className="bg-primary bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-dollar-sign text-primary"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card bg-success bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-success mb-1">Total Profit</h6>
                    <h4 className="fw-bold text-dark mb-0">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0
                      }).format(totalProfit)}
                    </h4>
                  </div>
                  <div className="bg-success bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-chart-line text-success"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card bg-info bg-opacity-10 border-0">
              <div className="card-body py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-title text-info mb-1">Growth Rate</h6>
                    <h4 className={`fw-bold mb-0 ${getGrowthClass(growthRate)}`}>
                      {growthRate > 0 ? '+' : ''}{growthRate}%
                      <i className={`${getGrowthIcon(growthRate)} ms-2 small`}></i>
                    </h4>
                  </div>
                  <div className="bg-info bg-opacity-20 rounded-2 p-2">
                    <i className="fas fa-trending-up text-info"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="flex-grow-1" style={{ minHeight: '300px' }}>
          <Bar data={getChartData()} options={options} />
        </div>

        {/* Insights */}
        <div className="mt-4 pt-3 border-top">
          <div className="row g-3">
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted">Average Monthly Revenue:</span>
                <strong className="text-dark">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0
                  }).format(averageRevenue)}
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted">Profit Margin:</span>
                <strong className="text-success">
                  {((totalProfit / totalRevenue) * 100).toFixed(1)}%
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted">Best Month:</span>
                <strong className="text-dark">
                  {chartData.reduce((max, item) => item.revenue > max.revenue ? item : max).month}
                </strong>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted">YoY Growth:</span>
                <strong className={getGrowthClass(growthRate)}>
                  {growthRate > 0 ? '+' : ''}{growthRate}%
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
        
        .flex-grow-1 {
          flex-grow: 1;
        }
      `}</style>
    </div>
  )
}

export default RevenueChart