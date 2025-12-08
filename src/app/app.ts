import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Dashboard';
  sidebarOpen = true;
  darkMode = false;
  searchQuery = '';

  // Date pickers
  dateFrom: Date = new Date(2024, 4, 27); // May 27, 2024
  dateTo: Date = new Date(2024, 4, 27); // May 27, 2024

  // Dropdown options
  categories = [
    { name: 'Select Category', code: 'all' },
    { name: 'Income', code: 'income' },
    { name: 'Expenses', code: 'expenses' },
    { name: 'Savings', code: 'savings' }
  ];

  services = [
    { name: 'Select Service', code: 'all' },
    { name: 'Service 1', code: 's1' },
    { name: 'Service 2', code: 's2' },
    { name: 'Service 3', code: 's3' },
    { name: 'Service 4', code: 's4' }
  ];

  selectedCategory: any = this.categories[0];
  selectedService: any = this.services[0];

  // Transaction data
  transactions = [
    { id: 1, name: 'C. Wallet', date: '27/5/2024', amount: '$50,000', status: 'Pending', color: '#fef3e5' },
    { id: 2, name: 'D. Wallet', date: '28/5/2024', amount: '$45,000', status: 'Completed', color: '#e5f5fe' },
    { id: 3, name: 'A. Savings', date: '29/5/2024', amount: '$30,000', status: 'Completed', color: '#f3e5fe' },
    { id: 4, name: 'B. Account', date: '30/5/2024', amount: '$28,000', status: 'Pending', color: '#e5fef0' },
    { id: 5, name: 'E. Income', date: '31/5/2024', amount: '$52,000', status: 'Completed', color: '#fee5e5' }
  ];

  // Bar chart options
  public chartOptions: any = {
    series: [
      {
        name: 'Income',
        data: [33000, 35000, 31000, 36000, 38000, 34000, 50000, 30000]
      },
      {
        name: 'Outcome',
        data: [28000, 30000, 27000, 31000, 33000, 30000, 40000, 27000]
      }
    ],
    chart: {
      type: 'bar',
      height: 320,
      toolbar: { show: false },
      fontFamily: 'Inter, sans-serif'
    },
    plotOptions: { 
      bar: { 
        horizontal: false, 
        columnWidth: '60%',
        borderRadius: 4
      } 
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 0, colors: ['transparent'] },
    xaxis: { 
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      labels: {
        style: {
          colors: '#9ca3af',
          fontSize: '12px'
        }
      }
    },
    yaxis: { 
      title: { text: undefined },
      labels: {
        formatter: function (val: number) {
          return val / 1000 + 'K';
        },
        style: {
          colors: '#9ca3af',
          fontSize: '12px'
        }
      }
    },
    fill: { 
      opacity: 1, 
      colors: ['#6366f1', '#c7d2fe']
    },
    legend: { 
      show: false
    },
    grid: {
      borderColor: '#f3f4f6',
      strokeDashArray: 3
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return '$' + val.toLocaleString();
        }
      }
    }
  };

  // Donut chart options
  public donutOptions: any = {
    series: [35, 25, 20, 20],
    chart: { 
      type: 'donut', 
      height: 300,
      fontFamily: 'Inter, sans-serif'
    },
    labels: ['Service 1', 'Service 2', 'Service 3', 'Service 4'],
    colors: ['#6366f1', '#a5b4fc', '#c7d2fe', '#e0e7ff'],
    legend: { 
      position: 'bottom',
      fontSize: '13px',
      fontWeight: 500,
      labels: {
        colors: '#6b7280'
      },
      markers: {
        width: 10,
        height: 10,
        radius: 10
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: false
          }
        }
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      width: 0
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val + '%';
        }
      }
    }
  };

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}
