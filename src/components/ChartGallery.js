'use client';
import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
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
  ArcElement,
  RadialLinearScale
} from 'chart.js';
import { 
  Line, 
  Bar, 
  Pie, 
  Doughnut, 
  Radar, 
  PolarArea 
} from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
);

// Custom Hook for Chart Data
const useChartData = () => ({
  monthly: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [
      {
        label: 'Sales 2023',
        data: [65, 59, 80, 81, 56, 55],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
      {
        label: 'Sales 2024',
        data: [28, 48, 40, 19, 86, 27],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  },
  category: {
    labels: ['Electronics', 'Clothing', 'Food', 'Books', 'Others'],
    datasets: [{
      data: [12, 19, 3, 5, 2],
      backgroundColor: [
        'rgba(255, 99, 132, 0.7)',
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(153, 102, 255, 0.7)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
      ],
      borderWidth: 1,
    }],
  },
  performance: {
    labels: ['Customer Service', 'Sales Growth', 'Market Share', 'Innovation', 'Efficiency', 'Quality'],
    datasets: [{
      label: 'Company Performance',
      data: [85, 70, 60, 90, 75, 65],
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1,
    }],
  }
});

// Custom Hook for Chart Options
const useChartOptions = () => ({
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Business Analytics Dashboard',
      font: {
        size: 16,
        weight: 'bold',
      },
    },
  },
});

// Chart Container Component
const ChartContainer = ({ title, children }) => (
  <Box sx={{ 
    p: 3, 
    bgcolor: 'white', 
    borderRadius: 2, 
    boxShadow: 3,
    '&:hover': {
      boxShadow: 6,
      transition: 'box-shadow 0.3s ease-in-out'
    }
  }}>
    <Typography variant="h6" sx={{ mb: 2, color: 'text.primary', fontWeight: 600 }}>
      {title}
    </Typography>
    {children}
  </Box>
);

// Base Chart Component
const BaseChart = ({ title, type, data, options }) => {
  const ChartComponent = {
    line: Line,
    bar: Bar,
    pie: Pie,
    doughnut: Doughnut,
    radar: Radar,
    polarArea: PolarArea
  }[type];

  return (
    <ChartContainer title={title}>
      <ChartComponent data={data} options={options} />
    </ChartContainer>
  );
};

// Individual Chart Components
const MonthlySalesChart = ({ data, options }) => (
  <BaseChart 
    title="Monthly Sales Trend"
    type="line"
    data={data.monthly}
    options={options}
  />
);

const RevenueComparisonChart = ({ data, options }) => (
  <BaseChart 
    title="Revenue Comparison"
    type="bar"
    data={data.monthly}
    options={options}
  />
);

const ProductCategoriesChart = ({ data }) => (
  <BaseChart 
    title="Product Categories"
    type="pie"
    data={data.category}
  />
);

const SalesDistributionChart = ({ data }) => (
  <BaseChart 
    title="Sales Distribution"
    type="doughnut"
    data={data.category}
  />
);

const PerformanceMetricsChart = ({ data }) => (
  <BaseChart 
    title="Performance Metrics"
    type="radar"
    data={data.performance}
  />
);

const MarketShareChart = ({ data }) => (
  <BaseChart 
    title="Market Share Analysis"
    type="polarArea"
    data={data.category}
  />
);

// Chart Grid Component
const ChartGrid = ({ children }) => (
  <Grid container spacing={3}>
    {children}
  </Grid>
);

// Chart Item Component
const ChartItem = ({ children }) => (
  <Grid item xs={12} md={6} lg={4}>
    {children}
  </Grid>
);

// Main Chart Gallery Component
const ChartGallery = () => {
  const chartData = useChartData();
  const chartOptions = useChartOptions();

  return (
    <Box sx={{ 
      p: 3, 
      bgcolor: 'grey.100',
      borderRadius: 2
    }}>
      <Typography variant="h5" sx={{ 
        fontWeight: 'bold', 
        mb: 3, 
        color: 'text.primary' 
      }}>
        Analytics Overview
      </Typography>
      
      <ChartGrid>
        <ChartItem>
          <MonthlySalesChart data={chartData} options={chartOptions} />
        </ChartItem>
        <ChartItem>
          <RevenueComparisonChart data={chartData} options={chartOptions} />
        </ChartItem>
        <ChartItem>
          <ProductCategoriesChart data={chartData} />
        </ChartItem>
        <ChartItem>
          <SalesDistributionChart data={chartData} />
        </ChartItem>
        <ChartItem>
          <PerformanceMetricsChart data={chartData} />
        </ChartItem>
        <ChartItem>
          <MarketShareChart data={chartData} />
        </ChartItem>
      </ChartGrid>
    </Box>
  );
};

export default ChartGallery; 