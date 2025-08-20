import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Svg, { Defs, LinearGradient, Stop, Path, Circle } from 'react-native-svg';

const ChartWithGradientFill = () => {
  // Width calculation
  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 16;
  
  // Chart data
  const data = {
    labels: ["Nov 10", "Nov 15", "Nov 20", "Nov 25", "Nov 30"],
    datasets: [
      {
        data: [4200, 3900, 4350, 4500, 4228],
        color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`, // Indigo color
        strokeWidth: 2
      }
    ],
  };

  // Custom decorator for the highlighted point
  const decorator = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: 75,
          left: 60,
          backgroundColor: '#3b82f6',
          padding: 4,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>$3920</Text>
      </View>
    );
  };

  return (
    <View className="mt-2 px-2">
      <LineChart
        data={data}
        width={chartWidth}
        height={180}
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#6366f1',
            fill: '#ffffff'
          },
          // This enables the fill under the line
          fillShadowGradient: '#6366f1',
          fillShadowGradientOpacity: 0.2,
        }}
        bezier
        style={{
          marginVertical: 8,
          // borderRadius: 16,
        }}
        withDots={true}
        withInnerLines={false}
        withOuterLines={false}
        withShadow={false}
        withHorizontalLabels={false}
        withVerticalLabels={true}
        withVerticalLines={true}
        decorator={decorator}
        // These properties help create the gradient fill effect
        withHorizontalLines={false}
        // withVerticalLines={false}
        // withDots={true}
        segments={5}
        renderDotContent={({ x, y, index, indexData }) => {
          // Only show dot and label for the highlighted point
          if (index === 1) {
            return (
              <>
                <Circle
                  cx={x}
                  cy={y}
                  r={6}
                  fill="white"
                  stroke="#6366f1"
                  strokeWidth={2}
                />
              </>
            );
          }
          return null;
        }}
      />
    </View>
  );
};

// For custom gradient implementation (alternative approach)
const CustomChartWithGradient = () => {
  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 16;
  const chartHeight = 180;
  
  // Sample data points
  const dataPoints = [40, 60, 30, 70, 50, 90, 60];
  
  // Calculate the path for the line
  const createPath = () => {
    const maxValue = 100;
    const xSegment = chartWidth / (dataPoints.length - 1);
    
    let path = `M 0 ${chartHeight - (dataPoints[0] / maxValue) * chartHeight}`;
    
    for (let i = 1; i < dataPoints.length; i++) {
      const x = i * xSegment;
      const y = chartHeight - (dataPoints[i] / maxValue) * chartHeight;
      path += ` L ${x} ${y}`;
    }
    
    // Add lines to bottom corners to close the path for filling
    path += ` L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;
    
    return path;
  };
  
  return (
    <View className="mt-2 px-2">
      <Svg height={chartHeight} width={chartWidth}>
        <Defs>
          <LinearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
            <Stop offset="100%" stopColor="#6366f1" stopOpacity={0.0} />
          </LinearGradient>
        </Defs>
        
        {/* Gradient fill area */}
        <Path
          d={createPath()}
          fill="url(#gradient)"
          stroke="#6366f1"
          strokeWidth={2}
        />
        
        {/* Highlight point */}
        <Circle
          cx={chartWidth / 3}
          cy={chartHeight / 2}
          r={6}
          fill="white"
          stroke="#6366f1"
          strokeWidth={2}
        />
      </Svg>
    </View>
  );
};

export { ChartWithGradientFill, CustomChartWithGradient };