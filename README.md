# PowerStream Cleaners Website

A modern, professional website for PowerStream Cleaners featuring futuristic design aesthetics, comprehensive project submission system, and admin gallery management.

## Features

### Customer-Facing Features
- **Modern Design**: Futuristic tech-forward aesthetic with gradients, animations, and glass-morphism effects
- **Project Submission**: Comprehensive form with photo upload, contact details, and project specifications
- **Service Portfolio**: Interactive gallery showcasing completed projects with category filtering
- **Responsive Design**: Optimized for all device types (mobile, tablet, desktop)
- **Contact Information**: Professional contact section with service areas and business hours

### Admin Features
- **Gallery Management**: Easy-to-use admin dashboard for managing completed projects
- **Photo Upload**: Batch upload capabilities for project photos
- **Content Management**: Add, edit, and remove project entries with categorization
- **Password Protection**: Simple admin access control

## Technology Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Responsive Design**: Mobile-first approach

## Setup Instructions

### 1. Development Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Email Integration Setup

For the project submission form to send emails, you'll need to integrate with an email service. Here are the recommended options:

#### Option A: EmailJS (Recommended for simplicity)
1. Create an account at [EmailJS](https://emailjs.com)
2. Install EmailJS: `npm install emailjs-com`
3. Configure your email service and template
4. Update the `handleProjectSubmission` function in `src/App.tsx`:

```javascript
import emailjs from 'emailjs-com';

const handleProjectSubmission = (submission: ProjectSubmission) => {
  // Send email with EmailJS
  emailjs.send(
    'your_service_id',
    'your_template_id',
    {
      customer_name: submission.customerInfo.name,
      customer_email: submission.customerInfo.email,
      customer_phone: submission.customerInfo.phone,
      customer_address: submission.customerInfo.address,
      project_type: submission.projectDetails.type,
      project_scope: submission.projectDetails.scope,
      project_timeline: submission.projectDetails.timeline,
      special_requirements: submission.projectDetails.requirements,
      // Note: File attachments require additional handling
    },
    'your_public_key'
  ).then(() => {
    console.log('Email sent successfully');
  }).catch((error) => {
    console.error('Email failed to send:', error);
  });
};
```

#### Option B: Formspree
1. Create account at [Formspree](https://formspree.io)
2. Update form action in `ProjectSubmissionForm.tsx`
3. Configure to receive form submissions via email

#### Option C: Custom Backend
For full file upload support, create a backend service using:
- Node.js/Express with Nodemailer
- Python/Flask with email libraries
- PHP with mail() function

### 3. Admin Access

Default admin password: `admin123`

**Important**: Change this password in production by modifying the `toggleAdminMode` function in `src/App.tsx`.

For production, implement proper authentication with:
- JWT tokens
- Secure login system
- Role-based access control

## Content Management Guide

### Managing the Gallery

1. **Access Admin Panel**:
   - Click "Admin" in the footer
   - Enter admin password
   - Navigate to gallery management

2. **Adding New Projects**:
   - Click "Add New Project"
   - Fill in project details (title, category, description, date, location)
   - Upload project photos (multiple files supported)
   - Click "Add Project" to save

3. **Managing Existing Projects**:
   - Use edit button to modify project details
   - Add more photos using the upload button
   - Remove unwanted photos with the X button
   - Delete entire projects using the trash button

4. **Organizing Projects**:
   - Use consistent categories: Residential, Commercial, Concrete, Fleet, Deck, Industrial
   - Add descriptive titles that highlight the transformation
   - Include location information for local SEO benefits
   - Use high-quality before/after photos when possible

### Best Practices for Gallery Content

1. **Photo Quality**:
   - Use high-resolution images (minimum 800px width)
   - Ensure good lighting and clear visibility of results
   - Include before/after shots when possible
   - Compress images for web optimization

2. **Project Descriptions**:
   - Be specific about services provided
   - Mention any special techniques or challenges overcome
   - Include approximate project size or timeline
   - Use keywords relevant to your services

3. **Categories**:
   - Keep categories consistent
   - Use them strategically for filtering
   - Consider your most common service types

## Customization

### Color Scheme
The website uses a cyan/blue gradient theme. To customize:

1. **Primary Colors**: Update Tailwind config or CSS variables
2. **Gradients**: Modify gradient classes in components
3. **Hover Effects**: Adjust transition and shadow effects

### Content Updates

1. **Business Information**: Update contact details in `Contact.tsx`
2. **Service Areas**: Modify service area information in footer and contact sections
3. **Services**: Update service offerings in `Services.tsx`
4. **Company Description**: Modify hero and about sections

### Adding New Features

The codebase is modular and easy to extend:

1. **New Components**: Add to `src/components/`
2. **New Pages**: Update navigation in `Header.tsx` and routing in `App.tsx`
3. **Form Fields**: Extend types in `src/types/index.ts`

## SEO Optimization

The website includes basic SEO optimizations:

1. **Meta Tags**: Update in `index.html`
2. **Structured Content**: Proper heading hierarchy
3. **Alt Text**: Add to all images
4. **Local SEO**: Service area information included

For enhanced SEO:
- Add Google Analytics
- Implement structured data markup
- Create XML sitemap
- Add Open Graph meta tags

## Deployment

### Static Hosting (Recommended)
Deploy to services like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

### Build for Production
```bash
npm run build
```

### Environment Variables
For production, configure:
- Email service API keys
- Analytics tracking IDs
- Admin credentials (use environment variables)

## Maintenance

### Regular Updates
1. **Content**: Keep gallery updated with recent projects
2. **Contact Info**: Ensure all business details are current
3. **Dependencies**: Update packages regularly for security
4. **Backups**: Backup project data and admin content

### Monitoring
- Monitor form submissions
- Check email delivery
- Review site performance
- Monitor for broken images or links

## Support

For technical support or customization requests:
- Review component documentation
- Check browser console for errors
- Test email integration thoroughly
- Validate responsive design on actual devices

---

**PowerStream Cleaners** - Professional Power Washing Services
Built with modern web technologies for optimal performance and user experience.