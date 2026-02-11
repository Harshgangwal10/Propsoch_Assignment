# Propsoch - Real Estate Advisory Platform

A modern, responsive real estate advisory website built with Next.js and TypeScript, designed to connect property buyers with expert advisors across India.

# Live Link - https://propsoch-gray.vercel.app/

## About This Website

Propsoch is a comprehensive real estate advisory platform that revolutionizes the property buying experience. Our platform connects intelligent homebuyers with certified property advisors who provide end-to-end guidance, from property search to final transaction. We focus on quality over quantity, ensuring every property visit is meaningful and every negotiation is optimized.

### Key Features

- **Expert Advisor Network**: Access to 50+ certified property advisors across 15+ cities
- **Smart Property Search**: AI-powered recommendations and advanced filtering
- **Market Intelligence**: Real-time data and analytics for informed decisions
- **End-to-End Support**: Complete transaction assistance from consultation to handover
- **Mobile-First Design**: Fully responsive experience across all devices

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **Icons**: Lucide React
- **Deployment**: Vercel

## UX & Performance Analysis

### Lighthouse Scores

| Category       | Score |
| -------------- | ----- |
| Performance    | 61    |
| Accessibility  | 71    |
| Best Practices | 50    |
| SEO            | 100   |

### Performance Insights

- **Performance (61)**: The score indicates room for optimization in loading times, image compression, and resource minification
- **Accessibility (71)**: Good foundation with some improvements needed in color contrast, alt text, and keyboard navigation
- **Best Practices (50)**: Requires attention to security headers, HTTPS usage, and modern web standards
- **SEO (100)**: Perfect optimization for search engine visibility with proper meta tags and structured data

## Key UX/UI Issues Identified & Fixes

### 1. Footer Responsiveness Issues

**Issue**: Footer not fully responsive, second button UI unclear
**Fix**: Improved responsive grid layout (`grid-cols-1 sm:grid-cols-2 md:grid-cols-4`), enhanced button styling with better contrast and clear visual hierarchy

### 2. Footer Navigation & Layout Problems

**Issue**: Footer button navigation not working upward, top areas section misplaced in footer
**Fix**: Restructured footer component with proper section ordering, implemented smooth scroll-to-top functionality, repositioned areas section above footer

### 3. Loading Performance Issues

**Issue**: Other sections taking time to fetch data
**Fix**: Implemented lazy loading for components, added loading states, optimized data fetching with proper error boundaries

### 4. Console Errors - General JavaScript Errors

**Issue**: Various console errors appearing during development and production
**Fix**: Added comprehensive error boundaries, implemented proper error handling for async operations, cleaned up unused scripts and dependencies causing console noise

### 5. Button Styling Issues

**Issue**: Buttons not properly styled, inconsistent appearance across components
**Fix**: Standardized button styles with consistent padding, colors, and hover states using Tailwind CSS classes, improved accessibility with proper focus states and contrast ratios

### 6. Button Hover Effects Missing

**Issue**: Buttons not showing hover effects, poor user feedback on interaction
**Fix**: Added proper hover states with color transitions, scale effects, and visual feedback using Tailwind CSS hover classes for better user experience

### 7. Font Usage Issues

**Issue**: Font also not good used in
**Fix**: Consider using more readable or brand-appropriate fonts, such as switching to a serif font for better readability or customizing font weights.

