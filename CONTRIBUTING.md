# Contributing to Mappy

Thank you for your interest in contributing to Mappy! This document provides guidelines for contributing to this personal GPX track manager.

## 🤝 How to Contribute

### Reporting Bugs

1. **Check existing issues** first to avoid duplicates
2. **Use the bug report template** if available
3. **Include detailed information**:
   - Steps to reproduce the bug
   - Expected vs actual behavior
   - Browser and operating system
   - Screenshots if applicable
   - Console errors if any

### Suggesting Features

1. **Check existing feature requests** to avoid duplicates
2. **Describe the feature** clearly:
   - What problem does it solve?
   - How would it work?
   - Why would it be useful?
3. **Consider the scope**: Remember this is a personal, single-user application

### Contributing Code

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** following the code style guidelines
4. **Test your changes** thoroughly
5. **Commit your changes**: `git commit -m 'Add amazing feature'`
6. **Push to your branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

## 📋 Development Setup

### Prerequisites

- Node.js 18+ and npm
- Git
- A Supabase account for testing

### Local Development

1. **Clone your fork**:
   ```bash
   git clone https://github.com/yourusername/mappy.git
   cd mappy
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** to `http://localhost:5173`

### Testing

```bash
# Run linting
npm run lint

# Build for production (test build process)
npm run build

# Preview production build
npm run preview
```

## 🎯 Code Style Guidelines

### General Principles

- **Keep it simple**: This is a personal project template
- **Follow existing patterns**: Look at existing code for examples
- **Single responsibility**: Components should have a clear, single purpose
- **Responsive design**: Ensure changes work on mobile and desktop

### TypeScript

- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` type when possible
- Use meaningful variable and function names

### React

- Use functional components with hooks
- Follow React best practices
- Use proper error boundaries where needed
- Implement proper loading and error states

### Styling

- Use Tailwind CSS classes
- Follow the existing design system
- Use semantic color tokens from `index.css`
- Ensure dark/light mode compatibility
- Test responsive behavior

### File Organization

```
src/
├── components/         # Reusable components
│   ├── ui/            # Base UI components (shadcn)
│   └── ...            # Feature-specific components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
├── pages/             # Page components
└── integrations/      # External service integrations
```

### Naming Conventions

- **Components**: PascalCase (`MapInterface.tsx`)
- **Hooks**: camelCase starting with "use" (`useTracks.ts`)
- **Files**: PascalCase for components, camelCase for utilities
- **Functions**: camelCase (`handleTrackUpload`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)

## 🗺️ Architecture Guidelines

### Component Design

- **Small, focused components**: Each component should have a single responsibility
- **Prop interfaces**: Define clear TypeScript interfaces for props
- **Error handling**: Implement proper error boundaries and loading states
- **Accessibility**: Include proper ARIA labels and keyboard navigation

### State Management

- **Local state**: Use `useState` for component-specific state
- **Shared state**: Use custom hooks for shared logic
- **Server state**: Use existing patterns with Supabase
- **Form state**: Use `react-hook-form` for complex forms

### API Integration

- **Supabase patterns**: Follow existing patterns in `useTracks.ts` and `useAuth.ts`
- **Error handling**: Proper error handling and user feedback
- **Loading states**: Show appropriate loading indicators
- **Type safety**: Use generated Supabase types

## 🧪 Testing Guidelines

### Manual Testing Checklist

- [ ] Authentication flow works correctly
- [ ] GPX file upload and processing
- [ ] Map rendering and track display
- [ ] Track status updates
- [ ] Responsive design on mobile/desktop
- [ ] Dark/light mode compatibility
- [ ] Error handling for edge cases

### Test Data

- Use sample GPX files for testing
- Test with various file sizes and formats
- Test edge cases (empty files, invalid formats)

## 🔄 Pull Request Process

### Before Submitting

1. **Test thoroughly** on your local environment
2. **Check responsive design** on different screen sizes
3. **Verify dark/light mode** compatibility
4. **Run linting**: `npm run lint`
5. **Test build process**: `npm run build`

### Pull Request Description

Include:

- **Clear title** describing the change
- **Detailed description** of what was changed and why
- **Screenshots** for UI changes
- **Testing notes** explaining how you tested the changes
- **Breaking changes** if any

### Review Process

1. Maintainers will review your PR
2. Address any feedback or requested changes
3. Once approved, your PR will be merged
4. Your contribution will be acknowledged

## 🐛 Debugging Tips

### Common Issues

- **Build failures**: Check TypeScript errors and missing dependencies
- **Supabase connection**: Verify environment variables and network connectivity
- **Map rendering**: Check Leaflet dependencies and CSS imports
- **File uploads**: Verify Supabase storage configuration

### Debugging Tools

- **React Developer Tools**: For component debugging
- **Browser DevTools**: For network and console debugging
- **Supabase Dashboard**: For database and storage debugging

## 📚 Resources

### Documentation

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Leaflet Documentation](https://leafletjs.com/reference.html)

### Design System

- [shadcn/ui Components](https://ui.shadcn.com)
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
- [Lucide Icons](https://lucide.dev)

### Tools

- [Lovable](https://lovable.dev) - Where this project was built
- [Supabase](https://supabase.com) - Backend services
- [Vercel](https://vercel.com) - Deployment platform

## 🏷️ Release Process

### Version Numbering

This project follows semantic versioning:
- **Major**: Breaking changes
- **Minor**: New features (backward compatible)
- **Patch**: Bug fixes

### Release Notes

- Document all user-facing changes
- Include migration notes if needed
- Thank contributors

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Documentation**: Check existing docs first

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make Mappy better! 🗺️