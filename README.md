# 💒 Wedding Planner

A beautiful, modern, and fully responsive wedding planning web application built with React, Vite, and Tailwind CSS. This app helps you manage every aspect of your wedding planning journey - from tasks and vendors to guests and budget - all in one elegant interface.

![Wedding Planner](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: View total tasks, vendors, events, and guests at a glance
- **Event Countdown**: Live countdown timer to your wedding day
- **Budget Overview**: Track your spending with visual progress bars
- **Upcoming Events**: See your next events and their details
- **Alerts**: Get notified about overdue tasks
- **Recent Activity**: Keep track of your latest updates

### ✅ Task Management
- **CRUD Operations**: Create, read, update, and delete tasks
- **Status Tracking**: Pending, In Progress, Completed
- **Categories**: Venue, Catering, Decoration, Photography, and more
- **Due Dates**: Set deadlines with overdue indicators
- **Event Linking**: Associate tasks with specific wedding events
- **Search & Filter**: Find tasks quickly by status, category, or keywords

### 👥 Vendor Management
- **Comprehensive Details**: Store vendor name, type, and contact information
- **Payment Tracking**: Monitor payment status (Pending, Partial, Paid)
- **Booking Dates**: Keep track of vendor booking schedules
- **Contact Info**: Phone, email, and website for each vendor
- **Notes & Documents**: Add notes and document references
- **Financial Overview**: See total paid and partial payments

### 📅 Event Manager
- **Pre-defined Events**: Engagement, Haldi, Mehendi, Wedding, Reception
- **Custom Events**: Add your own special ceremonies
- **Complete Details**: Date, time, venue, and descriptions
- **Timeline View**: Upcoming, past, and unscheduled events
- **Task Integration**: See linked tasks for each event
- **Color Coding**: Visual distinction between event types

### 🎉 Guest Management
- **Guest List**: Comprehensive guest database
- **Categories**: Family, Friends, Office, Other
- **RSVP Tracking**: Pending, Accepted, Declined
- **Invitation Status**: Not Sent, Sent, Delivered
- **Plus One Support**: Track guests bringing companions
- **Event Invitations**: Invite guests to specific events
- **Export Functionality**: Download guest list as CSV

### 💰 Budget Tracker
- **Total Budget**: Set and track your overall wedding budget
- **Expense Management**: Add planned and actual expenses
- **Category Breakdown**: Visual breakdown by expense category
- **Progress Visualization**: See budget usage with progress bars
- **Vendor Linking**: Connect expenses to specific vendors
- **Over-budget Alerts**: Get warned when exceeding budget

### 🔄 Data Management
- **Local Storage**: All data stored in browser's localStorage
- **Export/Import**: Backup and restore your data as JSON
- **Data Persistence**: Your data stays even after closing the browser
- **No Backend Required**: Fully client-side application

### 🎨 Design Features
- **Modern UI**: Clean, elegant wedding-themed design
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Beautiful Colors**: Rose, purple, and gold color palette
- **Smooth Animations**: Fade-in, slide-up effects
- **Custom Fonts**: Playfair Display and Inter
- **Glassmorphism**: Modern glass effect styling
- **Status Badges**: Color-coded status indicators

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mariyatta-Louis/wed-planner.git
   cd wed-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

This will generate optimized files in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Deploy to GitHub Pages

### Method 1: Using gh-pages (Recommended)

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Build and deploy**
   ```bash
   npm run deploy
   ```

   This will:
   - Build your application
   - Create/update the `gh-pages` branch
   - Push the built files to GitHub

3. **Configure GitHub Pages**
   - Go to your repository on GitHub
   - Navigate to Settings → Pages
   - Under "Source", select the `gh-pages` branch
   - Click Save

4. **Access your app**
   
   Your app will be available at: `https://mariyatta-louis.github.io/wed-planner/`

### Method 2: Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Push dist folder to gh-pages branch**
   ```bash
   git add dist -f
   git commit -m "Deploy to GitHub Pages"
   git subtree push --prefix dist origin gh-pages
   ```

3. **Configure GitHub Pages** (same as Method 1, step 3)

## 🗂️ Project Structure

```
wedding-planner/
├── public/
│   └── wedding-icon.svg          # App icon
├── src/
│   ├── components/
│   │   ├── Layout.jsx             # Main layout with navigation
│   │   ├── Modal.jsx              # Reusable modal component
│   │   ├── Card.jsx               # Card component
│   │   ├── Button.jsx             # Button component
│   │   ├── StatusBadge.jsx        # Status indicator badges
│   │   ├── SearchFilter.jsx       # Search and filter component
│   │   ├── DataExport.jsx         # Export/import functionality
│   │   └── Countdown.jsx          # Event countdown timer
│   ├── pages/
│   │   ├── Dashboard.jsx          # Dashboard page
│   │   ├── Tasks.jsx              # Task management
│   │   ├── Vendors.jsx            # Vendor management
│   │   ├── Events.jsx             # Event management
│   │   ├── Guests.jsx             # Guest management
│   │   └── Budget.jsx             # Budget tracker
│   ├── hooks/
│   │   └── useLocalStorage.js     # Custom localStorage hook
│   ├── utils/
│   │   └── storage.js             # Storage utilities
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # App entry point
│   └── index.css                  # Global styles
├── .gitignore
├── index.html
├── package.json
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
└── README.md
```

## 🛠️ Technology Stack

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and dev server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **React Router 6.20.0** - Client-side routing
- **Lucide React** - Beautiful icon library
- **date-fns** - Date manipulation library
- **LocalStorage API** - Client-side data persistence

## 💾 Data Storage

All data is stored locally in your browser using the **LocalStorage API**. This means:

✅ **Pros:**
- No backend or database required
- Works completely offline
- Fast and responsive
- Free to host on GitHub Pages
- Privacy-focused (data never leaves your device)

⚠️ **Important Notes:**
- Data is browser-specific (won't sync across devices)
- Clearing browser data will delete your wedding plans
- **Always backup your data** using the Export feature
- Storage limit is typically 5-10MB (more than enough for wedding planning)

### Backup Your Data

1. Go to the Dashboard
2. Click "Export Data"
3. Save the JSON file to a safe location
4. To restore, click "Import Data" and select your backup file

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  wedding: {
    rose: { /* your rose shades */ },
    purple: { /* your purple shades */ },
    gold: { /* your gold shades */ },
  },
}
```

### Changing Fonts

Edit `index.html` to change Google Fonts, then update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['YourFont', 'system-ui', 'sans-serif'],
  display: ['YourDisplayFont', 'serif'],
}
```

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 💡 Tips for Best Experience

1. **Regular Backups**: Export your data weekly to avoid any loss
2. **Use Chrome/Firefox**: For best compatibility and performance
3. **Mobile Access**: Add to home screen for app-like experience
4. **Share Access**: Export data and import on other devices to sync
5. **Print Lists**: Use browser print function to create physical copies

## 🐛 Troubleshooting

### Data Not Saving
- Check if localStorage is enabled in your browser
- Clear browser cache and reload
- Try a different browser

### App Not Loading
- Clear browser cache
- Check browser console for errors
- Ensure JavaScript is enabled

### Deployment Issues
- Verify `base` path in `vite.config.js` matches your repo name
- Check GitHub Pages settings
- Wait a few minutes after deployment

## 📧 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

---

**Made with ❤️ for your special day**

Happy Wedding Planning! 💒✨
