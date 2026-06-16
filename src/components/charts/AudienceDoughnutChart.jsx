import { memo } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const AudienceDoughnutChart = () => {
  const data = {
    labels: ['Instagram', 'Facebook', 'LinkedIn', 'Twitter/X', 'TikTok'],
    datasets: [
      {
        data: [45, 25, 15, 10, 5],
        backgroundColor: [
          '#EC4899', // Instagram pink
          '#3B82F6', // Facebook blue
          '#0284C7', // LinkedIn blue
          '#0F172A', // Twitter dark
          '#000000', // TikTok dark
        ],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: {
        display: false, // Disable default legend to build custom one and ensure perfect centering
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
      }
    }
  }

  return (
    <div className="w-full h-full flex items-center">
      {/* Chart Container - takes up left side */}
      <div className="relative w-2/3 h-full flex items-center justify-center">
        <Doughnut data={data} options={options} />
        {/* Centered Text perfectly aligned with the Doughnut hole */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold text-color-text-primary">1.2M</span>
          <span className="text-sm text-color-text-muted mt-1">Total Audience</span>
        </div>
      </div>
      
      {/* Custom HTML Legend - takes up right side */}
      <div className="w-1/3 flex flex-col justify-center space-y-4 pl-4">
        {data.labels.map((label, i) => (
          <div key={label} className="flex items-center space-x-3">
            <span 
              className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
              style={{ backgroundColor: data.datasets[0].backgroundColor[i] }}
            />
            <span className="text-sm font-medium text-color-text-muted whitespace-nowrap">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default memo(AudienceDoughnutChart)
