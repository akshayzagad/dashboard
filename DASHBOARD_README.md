# Responsive Dashboard - Angular + Bootstrap

A modern, responsive dashboard application built with Angular 21 and Bootstrap 5, featuring interactive charts, data visualization, and a clean UI design.

## ✨ Features

### 📊 Dashboard Components
- **Sidebar Navigation**: Collapsible sidebar with smooth animations and active state indicators
- **Statistics Cards**: Four cards displaying Total Balance, Income, Savings, and Expenses with percentage changes
- **Interactive Charts**: 
  - Bar chart showing Income vs Outcome analytics using ApexCharts
  - Donut chart displaying Revenue by Category
- **Date Filters**: PrimeNG calendar components for date range selection
- **Dropdown Filters**: Category and Service selection dropdowns
- **Transaction Table**: Detailed transaction report with status badges

### 🎨 Design Features
- Clean, modern UI with purple/violet color scheme
- Responsive design for desktop, tablet, and mobile devices
- Smooth animations and transitions
- Bootstrap Icons integration
- Custom PrimeNG theme styling
- Dark mode toggle (UI ready)

### 📱 Responsive Breakpoints
- **Desktop**: Full sidebar, multi-column layout
- **Tablet** (≤992px): Collapsible sidebar, adjusted grid
- **Mobile** (≤768px): Stacked layout, full-width components

## 🚀 Technologies Used

- **Angular 21.0.0**: Latest Angular framework with standalone components
- **Bootstrap 5.3.2**: For responsive grid and utilities
- **Bootstrap Icons 1.11.0**: Icon library
- **PrimeNG 17.0.0**: UI component library (Calendar, Dropdown, Button)
- **ApexCharts 3.40.0**: Interactive charts
- **TypeScript**: Type-safe development
- **SCSS**: Enhanced CSS with variables

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Steps

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to `http://localhost:4200/`

## 🏗️ Project Structure

```
src/
├── app/
│   ├── app.ts              # Main component with dashboard logic
│   ├── app.html            # Dashboard template
│   ├── app.css             # Component-specific styles
│   ├── app.config.ts       # App configuration with animations
│   └── app.routes.ts       # Routing configuration
├── styles.scss             # Global styles and theme
└── index.html              # Main HTML file
```

## 🎯 Key Components

### Sidebar
- Logo with custom SVG
- Navigation menu with active states
- User profile section
- Dark mode toggle
- Collapsible functionality

### Statistics Cards
Each card displays:
- Icon with color-coded background
- Title
- Value
- Percentage change (positive/negative)
- Menu options

### Charts
1. **Analytics Bar Chart**
   - Monthly Income vs Outcome comparison
   - Responsive and interactive
   - Custom color scheme

2. **Revenue Donut Chart**
   - Category-wise revenue distribution
   - Legend with percentages
   - Hover tooltips

### Transaction Table
- Sortable columns
- Status badges (Pending, Completed)
- User avatars
- Responsive design

## 🎨 Color Palette

```css
Primary: #6366f1 (Indigo)
Secondary: #c7d2fe (Light Indigo)
Success: #10b981 (Green)
Danger: #ef4444 (Red)
Warning: #f59e0b (Amber)
Info: #3b82f6 (Blue)
Background: #f8f9fb
Text Primary: #1f2937
Text Secondary: #6b7280
```

## 📱 Responsive Features

- **Mobile-First Approach**: Optimized for mobile devices
- **Flexible Grid**: Adapts to different screen sizes
- **Touch-Friendly**: Large tap targets for mobile users
- **Optimized Performance**: Lazy loading and efficient rendering

## 🔧 Configuration

### PrimeNG Theme
The application uses the Lara Light Blue theme with custom overrides for consistency.

### Chart Configuration
Charts are configured in `app.ts` with customizable:
- Colors
- Data series
- Labels
- Tooltips
- Legends

## 📝 Scripts

```json
{
  "start": "ng serve",
  "build": "ng build",
  "watch": "ng build --watch --configuration development",
  "test": "ng test"
}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 Assignment Requirements Met

✅ **Bootstrap 5**: Used for layout and responsiveness  
✅ **Angular Framework**: Built with Angular 21 standalone components  
✅ **Component Architecture**: Modular design with clear separation  
✅ **Responsive Design**: Mobile, tablet, and desktop optimized  
✅ **Custom SCSS/CSS**: Enhanced styling with proper spacing and typography  
✅ **Modular Components**: Sidebar, header, cards, charts, table  
✅ **Spacing & Typography**: Consistent design system  
✅ **Color Palette**: Matching the Figma design  
✅ **Animations**: Sidebar toggle, hover effects, card animations  
✅ **Charts**: ApexCharts for data visualization  
✅ **Date Picker**: PrimeNG calendar component  
✅ **Dropdown**: PrimeNG dropdown from Prime ng  

## 🎓 Learning Outcomes

This project demonstrates:
- Modern Angular development with standalone components
- Component-based architecture
- State management with signals
- Responsive design principles
- CSS/SCSS best practices
- Integration of third-party libraries
- TypeScript type safety
- Accessible UI patterns

## 🤝 Contributing

This is an assignment project. For improvements or suggestions, please reach out to the project maintainer.

## 📧 Contact

For questions or support, please contact the developer.

---

**Built with ❤️ using Angular & Bootstrap**
