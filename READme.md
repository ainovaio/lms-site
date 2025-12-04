# DESIGNO Educational LMS - Complete Setup Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Image Requirements](#image-requirements)
4. [Installation Steps](#installation-steps)
5. [Features List](#features-list)
6. [Browser Support](#browser-support)
7. [Troubleshooting](#troubleshooting)

---

## 📁 Project Overview

DESIGNO is a fully responsive educational Learning Management System (LMS) built with **HTML, CSS, and JavaScript only** (no frameworks). It features a modern gray and green color scheme with elegant animations and interactive elements.

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling with custom properties
- **JavaScript (ES6)** - Interactivity
- **Chart.js** - Data visualization
- **Font Awesome 6.4.0** - Icons
- **Google Fonts (Inter)** - Typography

---

## 📂 Folder Structure

Create the following folder structure:

```
designo-lms/
│
├── index.html (redirect to dashboard.html)
├── dashboard.html
├── assignments.html
├── schedule.html
├── recordings.html
├── discussions.html
├── resources.html
├── notes.html
├── downloads.html
├── classes.html
├── courses.html
├── payment.html
├── settings.html
│
├── styles.css (single CSS file for all pages)
├── script.js (JavaScript functionality)
│
└── images/
    ├── logo.webp
    ├── profile.webp
    ├── course-1.webp
    ├── course-2.webp
    ├── course-3.webp
    ├── course-4.webp
    ├── course-5.webp
    ├── course-6.webp
    ├── instructor-1.webp
    ├── instructor-2.webp
    ├── instructor-3.webp
    ├── avatar-1.webp
    ├── avatar-2.webp
    ├── avatar-3.webp
    ├── avatar-4.webp
    ├── avatar-5.webp
    ├── avatar-6.webp
    ├── avatar-7.webp
    └── avatar-8.webp
```

---

## 🖼️ Image Requirements

All images must be in **WebP format** for optimal performance.

### 1. Logo (logo.webp)
- **Size:** 40x40 pixels
- **Format:** WebP
- **Aspect Ratio:** 1:1 (Square)
- **Description:** Company/institution logo
- **Design:** 
  - Green (#10B981) background recommended
  - White icon or text
  - Simple, recognizable design
- **Example:** Letter "D" in white on green circle, or institution initials
- **Location:** `images/logo.webp`

---

### 2. Profile Picture (profile.webp)
- **Size:** 200x200 pixels
- **Format:** WebP
- **Aspect Ratio:** 1:1 (Square)
- **Description:** User profile photo
- **Design:**
  - Professional headshot
  - Clear face visibility
  - Neutral or solid background
- **Usage:** Header profile menu, dropdown, settings page
- **Location:** `images/profile.webp`

---

### 3. Course Images (course-1.webp to course-6.webp)
- **Size:** 640x360 pixels
- **Format:** WebP
- **Aspect Ratio:** 16:9 (Widescreen)
- **Description:** Course thumbnail images
- **Design Guidelines:**
  - High-quality, professional images
  - Related to design/education
  - Good lighting and composition
  - Vibrant but not oversaturated

#### Recommended Content for Each Course Image:

**course-1.webp** (UX/UI Design)
- Workspace with design tools
- Laptop showing Figma or design software
- Sketches, wireframes, or prototypes
- Color palettes or design elements

**course-2.webp** (Color Theory/Visual Design)
- Color wheels or palettes
- Paint brushes or design tools
- Vibrant color samples
- Design materials spread

**course-3.webp** (Prototyping)
- Wireframes on whiteboard
- Mobile/tablet showing prototypes
- Design sketches and mockups
- Collaborative design session

**course-4.webp** (Typography)
- Various font samples
- Typography posters
- Letterpress or type specimens
- Beautiful text layouts

**course-5.webp** (Mobile Design)
- Smartphones showing app interfaces
- Mobile UI mockups
- Responsive design layouts
- App design process

**course-6.webp** (Web Design)
- Desktop with web design
- Website mockups
- Responsive grid layouts
- Modern web interfaces

**Location:** `images/course-1.webp` through `images/course-6.webp`

---

### 4. Instructor Photos (instructor-1.webp to instructor-3.webp)
- **Size:** 80x80 pixels
- **Format:** WebP
- **Aspect Ratio:** 1:1 (Square)
- **Description:** Instructor/professor profile photos
- **Design:**
  - Professional headshots
  - Clear facial features
  - Will be displayed in circles
  - Neutral backgrounds preferred
- **Usage:** Course cards, class listings
- **Location:** `images/instructor-1.webp` through `images/instructor-3.webp`

---

### 5. Discussion Avatars (avatar-1.webp to avatar-8.webp)
- **Size:** 80x80 pixels
- **Format:** WebP
- **Aspect Ratio:** 1:1 (Square)
- **Description:** User avatars for chat/discussions
- **Design:**
  - Diverse set of profile pictures
  - Professional or friendly appearance
  - Clear and recognizable
  - Will be displayed in circles
- **Usage:** Discussion page, chat messages, channels
- **Naming Convention:**
  - avatar-1.webp (Sarah Johnson)
  - avatar-2.webp (Mike Chen)
  - avatar-3.webp (Emily Davis)
  - avatar-4.webp (Prof. Anderson)
  - avatar-5.webp (Alex Rivera)
  - avatar-6.webp (Jessica Wong)
  - avatar-7.webp (David Park)
  - avatar-8.webp (Marcus Taylor)
- **Location:** `images/avatar-1.webp` through `images/avatar-8.webp`

---

## 🎨 How to Create/Convert Images

### Method 1: Using Canva (Free)
1. Go to [Canva.com](https://www.canva.com)
2. Create custom dimensions (e.g., 640x360px)
3. Design or use stock images
4. Download as PNG
5. Convert to WebP using online converter

### Method 2: Using Photoshop
1. Create new document with required dimensions
2. Design or place images
3. Export as WebP format
   - File > Export > Save for Web (Legacy)
   - Choose WebP format
   - Quality: 80-90%

### Method 3: Using Online Tools

**For Creating Images:**
- [Unsplash](https://unsplash.com) - Free high-quality photos
- [Pexels](https://pexels.com) - Free stock photos
- [Pixabay](https://pixabay.com) - Free images

**For Converting to WebP:**
- [CloudConvert](https://cloudconvert.com/png-to-webp) - Batch convert
- [Squoosh](https://squoosh.app) - Google's image optimizer
- [WebP Converter](https://webp-converter.com) - Simple converter

### Method 4: Using Command Line (Advanced)

Install WebP tools:
```bash
# On Ubuntu/Debian
sudo apt-get install webp

# On macOS
brew install webp

# Convert PNG to WebP
cwebp input.png -o output.webp -q 80
```

---

## 📐 Image Dimension Quick Reference

| Image Type | Dimensions | Aspect Ratio | Quantity | Format |
|------------|------------|--------------|----------|--------|
| Logo | 40x40px | 1:1 | 1 | WebP |
| Profile | 200x200px | 1:1 | 1 | WebP |
| Course Thumbnails | 640x360px | 16:9 | 6 | WebP |
| Instructor Photos | 80x80px | 1:1 | 3 | WebP |
| User Avatars | 80x80px | 1:1 | 8 | WebP |

**Total Images Needed:** 19 images

---

## 🚀 Installation Steps

### Step 1: Download Files
1. Create a folder named `designo-lms` on your computer
2. Save all HTML files to this folder
3. Save `styles.css` to the folder
4. Save `script.js` to the folder

### Step 2: Create Images Folder
1. Create a subfolder named `images` inside `designo-lms`
2. Prepare all 19 images according to specifications above
3. Name them exactly as specified
4. Save all images to the `images` folder

### Step 3: Verify File Structure
Your folder should look like this:
```
designo-lms/
├── dashboard.html ✓
├── assignments.html ✓
├── schedule.html ✓
├── (all other HTML files) ✓
├── styles.css ✓
├── script.js ✓
└── images/
    ├── logo.webp ✓
    ├── profile.webp ✓
    ├── course-1.webp ✓
    ├── (all other images) ✓
```

### Step 4: Test Locally
1. Open `dashboard.html` in a web browser
2. Click through all navigation links
3. Test responsive design (resize browser)
4. Verify all images load correctly
5. Test notifications and profile dropdown
6. Test interactive features

### Step 5: Deploy (Optional)
Upload to any web hosting service:
- GitHub Pages (Free)
- Netlify (Free)
- Vercel (Free)
- Your own web server

---

## ✨ Features List

### 📊 Dashboard Page
- Welcome message with user name
- 4 stat cards (Attendance, Assignments, Grade, Payment)
- Recent enrolled course with progress
- Resource files list (3 items)
- Hours spent bar chart
- Performance gauge (circular progress)
- To-do list with checkboxes
- Interactive calendar
- Recent classes list
- Upcoming lessons

### 📝 Assignments Page
- 4 assignment stat cards
- File upload with drag-and-drop
- Assignment submission form
- Grid of assignments with status badges:
  - 3 Pending assignments
  - 1 Overdue assignment
  - 3 Completed assignments
- Action buttons (Start, Submit, View Details)

### 📅 Schedule Page
- Large interactive calendar
- Month navigation
- Event indicators on dates
- Today's schedule with 3 events
- Each event shows:
  - Time and duration
  - Professor/instructor
  - Room/location
  - Student count
  - Join/Remind buttons
- Upcoming events panel (4 events)
- Quick action buttons

### 🎥 Recordings Page
- 4 recording stat cards
- Filter by course category
- Sort options
- Recently added section (3 videos)
- Continue watching section (2 videos)
- Each recording shows:
  - Video thumbnail
  - Duration badge
  - NEW/WATCHED badges
  - Title and lecturer
  - View count and date
  - Progress bar
  - Watch/Resume button
  - Download button

### 🎓 Classes Page
- 4 class stat cards
- Live classes section with pulsing indicators (2 live)
- Join Now button with loading animation
- Upcoming classes list (3 classes)
- Set reminder toggle functionality
- All enrolled classes (3 cards)
- Progress tracking
- Star ratings

### 💬 Discussions Page
- Channel list sidebar with:
  - General channels (3)
  - Direct messages (4)
  - Online status indicators
  - Unread badges
- Main chat area with:
  - Chat header with call/video buttons
  - Message list (8 sample messages)
  - Typing indicator animation
  - Message input with attachments
  - Emoji and file upload buttons

### 📚 Courses Page
- 4 course stat cards
- Filter chips (7 categories)
- Available courses grid (6 courses)
- Each course shows:
  - Course thumbnail image
  - Category badge
  - Title and description
  - Instructor info
  - Star rating
  - Enroll button
  - Like/favorite button
  - Lesson count, duration, students
- My enrolled courses section (3 courses with progress)

### 💳 Payment Page
- 4 payment summary cards with:
  - Total fees
  - Amount paid with progress bar
  - Balance due
  - Next payment date
- Make payment form with:
  - Amount input
  - Payment method dropdown
  - Payment for dropdown
  - Payment details summary
- Payment history table (6 transactions)
- Export and filter options
- Saved payment methods (2 cards)
- Add new card option

### ⚙️ Settings Page
- Profile settings with photo upload
- Form fields:
  - Full name
  - Email
  - Phone number
  - Bio textarea
  - Country and city
- Notification preferences (6 toggle switches)
- Privacy settings (3 toggles)
- Appearance settings:
  - Theme selection
  - Language selection
  - Date format
  - Time format
- Account security:
  - Password change form
  - Two-factor authentication toggle
  - Login alerts toggle
- Learning preferences (3 toggles + playback speed)
- Data & storage:
  - Storage usage bar
  - Download settings
  - Clear cache button
- Danger zone:
  - Export data
  - Deactivate account
  - Delete account

### 🔔 Notification System (All Pages)
- Clickable notification bell icon
- Badge with unread count
- Dropdown with 5 sample notifications:
  - Class starting soon
  - Assignment due tomorrow
  - New discussion reply
  - Grade posted
  - New recording available
- Mark all as read button
- Individual close buttons
- Unread indicators (green background)
- Timestamps
- Icon for each notification type
- Smooth animations

### 👤 Profile Dropdown (All Pages)
- User profile picture
- User name
- Email address with icon
- Registration number with icon
- Contact number with icon
- Account settings link
- Logout button with confirmation

### 📱 Responsive Design
- Mobile hamburger menu
- Collapsible sidebar
- Stacked layouts on mobile
- Touch-friendly buttons
- Responsive tables
- Adaptive grid layouts
- Mobile-optimized dropdowns

### ⚡ Interactive Features
- Smooth page transitions
- Hover effects on cards
- Loading spinners
- Toast notifications
- Calendar date selection
- Progress bar animations
- Chart visualizations
- File upload simulation
- Form validation
- Button state changes
- Modal dialogs

---

## 🎨 Color Scheme

### Primary Colors
```css
--primary-green: #10B981
--dark-green: #059669
--light-green: #D1FAE5
```

### Gray Scale
```css
--gray-900: #111827 (Text)
--gray-800: #1F2937
--gray-700: #374151
--gray-600: #4B5563
--gray-500: #6B7280
--gray-400: #9CA3AF
--gray-300: #D1D5DB
--gray-200: #E5E7EB
--gray-100: #F3F4F6
--gray-50: #F9FAFB (Background)
--white: #FFFFFF
```

### Accent Colors
```css
--blue: #3B82F6 (Info)
--yellow: #F59E0B (Warning)
--red: #EF4444 (Error)
--pink: #EC4899 (Accent)
```

---

## 🌐 Browser Support

### Fully Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

### Mobile Browsers
- ✅ Chrome Mobile
- ✅ Safari iOS 14+
- ✅ Samsung Internet
- ✅ Firefox Mobile

### Not Supported
- ❌ Internet Explorer (any version)
- ❌ Browsers older than 2020

---

## 🔧 Troubleshooting

### Images Not Loading
**Problem:** Images show broken icon  
**Solution:**
1. Check file names match exactly (case-sensitive)
2. Verify images are in `images/` folder
3. Ensure images are in WebP format
4. Check file paths in HTML (should be `images/filename.webp`)

### Sidebar Not Showing on Mobile
**Problem:** Sidebar hidden on small screens  
**Solution:**
1. Click hamburger menu icon (☰) in top-left
2. Sidebar should slide in from left
3. Click anywhere outside to close

### Charts Not Displaying
**Problem:** Blank space where chart should be  
**Solution:**
1. Ensure Chart.js CDN is loaded
2. Check browser console for errors
3. Verify `<canvas>` element has correct ID
4. Make sure script.js is loaded after Chart.js

### Notifications Not Opening
**Problem:** Nothing happens when clicking bell icon  
**Solution:**
1. Check browser console for JavaScript errors
2. Verify script.js is properly linked
3. Ensure `id="notificationBtn"` exists on button
4. Clear browser cache and reload

### Profile Dropdown Not Working
**Problem:** Dropdown doesn't open on click  
**Solution:**
1. Verify script.js is loaded
2. Check `id="profileImg"` and `id="profileDropdown"` exist
3. Test in different browser
4. Clear cache and hard refresh (Ctrl+Shift+R)

### Responsive Layout Broken
**Problem:** Layout looks wrong on mobile  
**Solution:**
1. Check viewport meta tag is present in HTML
2. Test in browser dev tools (F12 > Toggle device toolbar)
3. Verify CSS media queries are working
4. Clear browser cache

### Calendar Days Overlapping Header
**Problem:** Calendar content appears over sticky header  
**Solution:**
1. This has been fixed with proper z-index values
2. If still occurring, clear browser cache
3. Ensure styles.css is the latest version

---

## 