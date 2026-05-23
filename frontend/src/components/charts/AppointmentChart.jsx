import React, { useState } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const AppointmentChart = ({ data = [] }) => {
  const [chartType, setChartType] = useState('line')
  const [timeRange, setTimeRange] = useState('week')
  const [showStats, setShowStats] = useState(true)

  // Default data if no data provided
  const defaultData = [
    { date: 'Mon', count: 12, completed: 10, cancelled: 1, revenue: 2400 },
    { date: 'Tue', count: 19, completed: 15, cancelled: 2, revenue: 3800 },
    { date: 'Wed', count: 15, completed: 12, cancelled: 1, revenue: 3000 },
    { date: 'Thu', count: 22, completed: 18, cancelled: 2, revenue: 4400 },
    { date: 'Fri', count: 18, completed: 15, cancelled: 1, revenue: 3600 },
    { date: 'Sat', count: 8, completed: 7, cancelled: 0, revenue: 1600 },
    { date: 'Sun', count: 4, completed: 3, cancelled: 1, revenue: 800 },
  ]

  const chartData = data.length > 0 ? data : defaultData

  const lineChartData = {
    labels: chartData.map(item => item.date),
    datasets: [
      {
        label: 'Total Appointments',
        data: chartData.map(item => item.count),
        borderColor: 'rgb(13, 110, 253)',
        backgroundColor: 'rgba(13, 110, 253, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: 'rgb(13, 110, 253)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Completed',
        data: chartData.map(item => item.completed || item.count * 0.8),
        borderColor: 'rgb(25, 135, 84)',
        backgroundColor: 'rgba(25, 135, 84, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        borderDash: [5, 5],
        fill: false,
        pointBackgroundColor: 'rgb(25, 135, 84)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      }
    ],
  }

  const barChartData = {
    labels: chartData.map(item => item.date),
    datasets: [
      {
        label: 'Scheduled',
        data: chartData.map(item => item.count),
        backgroundColor: 'rgba(13, 110, 253, 0.8)',
        borderColor: 'rgb(13, 110, 253)',
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      },
      {
        label: 'Completed',
        data: chartData.map(item => item.completed || item.count * 0.8),
        backgroundColor: 'rgba(25, 135, 84, 0.8)',
        borderColor: 'rgb(25, 135, 84)',
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      },
      {
        label: 'Cancelled',
        data: chartData.map(item => item.cancelled || item.count * 0.1),
        backgroundColor: 'rgba(220, 53, 69, 0.8)',
        borderColor: 'rgb(220, 53, 69)',
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      }
    ],
  }

  const revenueChartData = {
    labels: chartData.map(item => item.date),
    datasets: [
      {
        label: 'Revenue ($)',
        data: chartData.map(item => item.revenue || item.count * 200),
        borderColor: 'rgb(111, 66, 193)',
        backgroundColor: 'rgba(111, 66, 193, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: 'rgb(111, 66, 193)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        yAxisID: 'y',
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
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
              if (label.includes('Revenue')) {
                label += new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD'
                }).format(context.parsed.y)
              } else {
                label += context.parsed.y
              }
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
            if (value >= 1000) {
              return value / 1000 + 'k'
            }
            return value
          }
        }
      },
    },
  }

  const revenueOptions = {
    ...options,
    scales: {
      ...options.scales,
      y: {
        ...options.scales.y,
        ticks: {
          ...options.scales.y.ticks,
          callback: function(value) {
            return '$' + value
          }
        }
      }
    }
  }

  // Calculate statistics
  const totalAppointments = chartData.reduce((sum, item) => sum + item.count, 0)
  const completedAppointments = chartData.reduce((sum, item) => sum + (item.completed || item.count * 0.8), 0)
  const cancelledAppointments = chartData.reduce((sum, item) => sum + (item.cancelled || item.count * 0.1), 0)
  const totalRevenue = chartData.reduce((sum, item) => sum + (item.revenue || item.count * 200), 0)
  const completionRate = ((completedAppointments / totalAppointments) * 100).toFixed(1)

  const handleDownload = () => {
    // In a real app, this would generate and download a report
    console.log('Downloading chart data...')
  }

  const getChartData = () => {
    switch (chartType) {
      case 'line':
        return lineChartData
      case 'bar':
        return barChartData
      case 'revenue':
        return revenueChartData
      default:
        return lineChartData
    }
  }

  const getChartComponent = () => {
    switch (chartType) {
      case 'bar':
        return Bar
      case 'line':
      case 'revenue':
      default:
        return Line
    }
  }

  const ChartComponent = getChartComponent()
  const currentOptions = chartType === 'revenue' ? revenueOptions : options

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        {/* Header */}
        <div className="row align-items-center mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 rounded-2 p-2 me-3">
                <i className="fas fa-calendar-alt text-primary fs-5"></i>
              </div>
              <div>
                <h3 className="h5 mb-1 fw-bold text-dark">Appointments Analytics</h3>
                <p className="text-muted mb-0">Track your appointment trends and performance</p>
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
                <option value="line">Line Chart</option>
                <option value="bar">Bar Chart</option>
                <option value="revenue">Revenue</option>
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

              {/* Stats Toggle */}
              <button
                onClick={() => setShowStats(!showStats)}
                className="btn btn-outline-secondary btn-sm"
                title="Toggle Statistics"
              >
                <i className={`fas fa-chart-${showStats ? 'line' : 'bar'} me-1`}></i>
                Stats
              </button>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                className="btn btn-outline-secondary btn-sm"
                title="Download Report"
              >
                <i className="fas fa-download me-1"></i>
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        {showStats && (
          <div className="row g-3 mb-4">
            <div className="col-sm-6 col-lg-3">
              <div className="card bg-primary bg-opacity-10 border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-title text-primary mb-1">Total Appointments</h6>
                      <h3 className="fw-bold text-dark mb-0">{totalAppointments}</h3>
                      <small className="text-primary">This period</small>
                    </div>
                    <div className="bg-primary bg-opacity-20 rounded-2 p-2">
                      <i className="fas fa-users text-primary fs-5"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="card bg-success bg-opacity-10 border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-title text-success mb-1">Completed</h6>
                      <h3 className="fw-bold text-dark mb-0">{completedAppointments}</h3>
                      <small className="text-success">{completionRate}% completion rate</small>
                    </div>
                    <div className="bg-success bg-opacity-20 rounded-2 p-2">
                      <i className="fas fa-check-circle text-success fs-5"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="card bg-danger bg-opacity-10 border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-title text-danger mb-1">Cancelled</h6>
                      <h3 className="fw-bold text-dark mb-0">{cancelledAppointments}</h3>
                      <small className="text-danger">
                        {((cancelledAppointments / totalAppointments) * 100).toFixed(1)}% cancellation rate
                      </small>
                    </div>
                    <div className="bg-danger bg-opacity-20 rounded-2 p-2">
                      <i className="fas fa-clock text-danger fs-5"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="card bg-purple bg-opacity-10 border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="card-title text-purple mb-1">Revenue</h6>
                      <h3 className="fw-bold text-dark mb-0">${totalRevenue.toLocaleString()}</h3>
                      <small className="text-purple">From appointments</small>
                    </div>
                    <div className="bg-purple bg-opacity-20 rounded-2 p-2">
                      <i className="fas fa-dollar-sign text-purple fs-5"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chart */}
        <div className="mb-4" style={{ height: '400px' }}>
          <ChartComponent data={getChartData()} options={currentOptions} />
        </div>

        {/* Chart Legend Info */}
        <div className="border-top pt-3">
          <div className="row align-items-center">
            <div className="col-md-8">
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <div className="d-flex align-items-center">
                  <div className="bg-primary rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                  <small className="text-muted">Total Appointments</small>
                </div>
                {chartType !== 'revenue' && (
                  <>
                    <div className="d-flex align-items-center">
                      <div className="bg-success rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                      <small className="text-muted">Completed</small>
                    </div>
                    {chartType === 'bar' && (
                      <div className="d-flex align-items-center">
                        <div className="bg-danger rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                        <small className="text-muted">Cancelled</small>
                      </div>
                    )}
                  </>
                )}
                {chartType === 'revenue' && (
                  <div className="d-flex align-items-center">
                    <div className="bg-purple rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                    <small className="text-muted">Revenue</small>
                  </div>
                )}
              </div>
            </div>
            <div className="col-md-4 text-md-end">
              <small className="text-muted">
                Last updated: {new Date().toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="card bg-light border-0 mt-4">
          <div className="card-body">
            <h6 className="card-title fw-bold mb-3">Quick Insights</h6>
            <div className="row g-3">
              <div className="col-sm-6 col-md-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Peak Day:</span>
                  <strong className="text-dark">
                    {chartData.reduce((max, item) => item.count > max.count ? item : max).date}
                  </strong>
                </div>
              </div>
              <div className="col-sm-6 col-md-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Avg. Daily:</span>
                  <strong className="text-dark">{(totalAppointments / chartData.length).toFixed(1)}</strong>
                </div>
              </div>
              <div className="col-sm-6 col-md-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Success Rate:</span>
                  <strong className="text-success">{completionRate}%</strong>
                </div>
              </div>
              <div className="col-sm-6 col-md-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Revenue/Appt:</span>
                  <strong className="text-dark">${(totalRevenue / totalAppointments).toFixed(0)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .bg-purple {
          background-color: #6f42c1 !important;
        }
        
        .text-purple {
          color: #6f42c1 !important;
        }
        
        .card {
          border-radius: 0.75rem;
        }
        
        .card-body {
          padding: 1.5rem;
        }
      `}</style>
    </div>
  )
}

export default AppointmentChart