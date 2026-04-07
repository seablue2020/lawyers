import PropTypes from 'prop-types'
import * as echarts from 'echarts'
import ReactECharts from 'echarts-for-react'
import { ChinaData } from 'china-map-geojson'

echarts.registerMap('china', ChinaData)

function levelValue(level) {
  if (level === '高') return 3
  if (level === '中') return 2
  return 1
}

function RiskGeoMap({ regions }) {
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const data = params.data || {}
        return `${data.name || ''}<br/>风险等级：${data.level || '-'}<br/>预警中：${data.activeWarnings || 0} 条`
      },
    },
    geo: {
      map: 'china',
      roam: true,
      itemStyle: {
        areaColor: '#edf3fb',
        borderColor: '#8ea7c2',
      },
      emphasis: {
        itemStyle: {
          areaColor: '#dbe8f7',
        },
      },
    },
    visualMap: {
      min: 1,
      max: 3,
      left: 10,
      bottom: 10,
      text: ['高', '低'],
      calculable: false,
      inRange: {
        color: ['#7fbf7f', '#f2c06b', '#d86c60'],
      },
    },
    series: [
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        symbolSize: (value) => 8 + value[2] * 4,
        encode: { value: 2 },
        data: regions.map((item) => ({
          name: item.region,
          value: [item.center[0], item.center[1], levelValue(item.level)],
          level: item.level,
          activeWarnings: item.activeWarnings,
        })),
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: 420, width: '100%' }} />
}

RiskGeoMap.propTypes = {
  regions: PropTypes.arrayOf(
    PropTypes.shape({
      region: PropTypes.string.isRequired,
      center: PropTypes.arrayOf(PropTypes.number).isRequired,
      level: PropTypes.string.isRequired,
      companyCount: PropTypes.number.isRequired,
      activeWarnings: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default RiskGeoMap
