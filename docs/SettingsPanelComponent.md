# Settings Panel Component Documentation

A comprehensive settings panel with tabbed navigation, form controls, and full accessibility support.

## 📦 Components

### 1. SettingsPanel (Main Component)

Complete settings interface with tabbed navigation.

**Location:** `src/components/settings/SettingsPanel.tsx`

### 2. FormInput

Reusable text input component with validation and helper text.

**Location:** `src/components/settings/FormInput.tsx`

#### Props

```typescript
interface FormInputProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  helperText?: string;
}
```

### 3. Toggle

Accessible toggle switch component.

**Location:** `src/components/settings/Toggle.tsx`

#### Props

```typescript
interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}
```

### 4. Select

Dropdown select component.

**Location:** `src/components/settings/Select.tsx`

#### Props

```typescript
interface SelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
}

interface SelectOption {
  value: string;
  label: string;
}
```

## 🎨 Features

### ✅ Tab Navigation
- **4 Tabs**: Profile, Notifications, Privacy, Appearance
- Icons for each tab
- Active state highlighting
- Keyboard navigation (arrow keys)
- Responsive horizontal scroll on mobile
- ARIA roles and attributes

### ✅ Profile Tab
- Full name input
- Username input
- Email input (with validation)
- Phone number input
- Bio textarea
- Form validation
- Helper text

### ✅ Notifications Tab
- Email notifications toggle
- Push notifications toggle
- Task updates toggle
- Weekly digest toggle
- Team invites toggle
- Clear descriptions for each setting

### ✅ Privacy Tab
- Profile visibility dropdown (Public/Private/Team Only)
- Show email toggle
- Allow messages toggle
- Data collection toggle
- Helper text for each option

### ✅ Appearance Tab
- Theme selector (Light/Dark/System)
- Language dropdown (5 languages)
- Date format selector
- Compact mode toggle
- Immediate visual feedback

### ✅ Form Controls
- **Text Inputs**: Full name, email, username, phone
- **Textarea**: Bio field with multiple lines
- **Toggle Switches**: Boolean settings
- **Dropdowns**: Select from predefined options
- **Action Buttons**: Save and Cancel

### ✅ Accessibility (WCAG 2.1 AA)
- ✓ Semantic HTML throughout
- ✓ ARIA roles (tablist, tab, tabpanel, switch)
- ✓ ARIA states (aria-selected, aria-checked, aria-controls)
- ✓ Keyboard navigation support
- ✓ Focus indicators on all interactive elements
- ✓ Screen reader friendly labels
- ✓ Error messages with aria-invalid
- ✓ Required field indicators
- ✓ Helper text with aria-describedby

### ✅ Responsive Design
- **Mobile (<768px)**:
  - Single column layout
  - Scrollable tabs
  - Full-width inputs
  - Touch-friendly controls

- **Tablet/Desktop (≥768px)**:
  - Two-column grid for inputs
  - All tabs visible
  - Optimized spacing

### ✅ Dark Mode Support
- All components styled for dark mode
- Proper color contrast
- Border and background colors
- Text color adjustments
- Focus ring colors adapted

## 🚀 Usage Examples

### Basic Usage

```tsx
import { SettingsPanel } from './components/settings/SettingsPanel';

function App() {
  return <SettingsPanel />;
}
```

### FormInput Usage

```tsx
import { FormInput } from './components/settings/FormInput';

const [email, setEmail] = useState('');

<FormInput
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  required
  placeholder="your@email.com"
  helperText="We'll never share your email"
/>
```

### Toggle Usage

```tsx
import { Toggle } from './components/settings/Toggle';

const [enabled, setEnabled] = useState(false);

<Toggle
  enabled={enabled}
  onChange={setEnabled}
  label="Email Notifications"
  description="Receive notifications via email"
/>
```

### Select Usage

```tsx
import { Select } from './components/settings/Select';

const [theme, setTheme] = useState('system');

<Select
  label="Theme"
  value={theme}
  onChange={setTheme}
  options={[
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System Default' },
  ]}
  helperText="Choose your preferred theme"
/>
```

### With Error Handling

```tsx
const [email, setEmail] = useState('');
const [error, setError] = useState('');

const validateEmail = (value: string) => {
  if (!value.includes('@')) {
    setError('Please enter a valid email');
  } else {
    setError('');
  }
  setEmail(value);
};

<FormInput
  label="Email"
  type="email"
  value={email}
  onChange={validateEmail}
  error={error}
  required
/>
```

## 🎯 Component Behavior

### Tab Switching
1. Click on any tab to switch views
2. Active tab highlighted with blue border
3. Content smoothly transitions
4. URL hash can be used for deep linking
5. Keyboard navigation supported

### Form Validation
1. Required fields marked with red asterisk
2. Real-time validation on blur
3. Error messages appear below fields
4. Submit blocked if validation fails
5. Success feedback on save

### Toggle Switches
1. Click or Space/Enter to toggle
2. Visual state change (color and position)
3. Immediate feedback
4. Disabled state supported
5. ARIA switch role for accessibility

### Dropdown Selects
1. Click to open options
2. Keyboard navigation (arrow keys)
3. Enter to select
4. Escape to close
5. Visual feedback on hover

## ♿ Accessibility Features

### Keyboard Navigation
- **Tab**: Navigate through form fields
- **Arrow Keys**: Navigate between tabs
- **Space/Enter**: Toggle switches and select options
- **Escape**: Close dropdowns
- Focus visible on all interactive elements

### Screen Readers
- All inputs have proper labels
- Helper text associated with inputs
- Error messages announced
- Toggle state announced
- Tab changes announced
- Required fields indicated

### ARIA Attributes
- `role="tablist"` on tab navigation
- `role="tab"` on each tab button
- `role="tabpanel"` on content areas
- `role="switch"` on toggles
- `aria-selected` for active tab
- `aria-checked` for toggle state
- `aria-controls` linking tabs to panels
- `aria-describedby` for helper text
- `aria-invalid` for error states
- `aria-required` for required fields

## 🎨 Customization

### Colors

Modify the color scheme:

```tsx
// Primary action color
className="bg-blue-600 hover:bg-blue-700"

// Success/enabled state
className="bg-green-600"

// Error state
className="bg-red-600 text-red-600"
```

### Spacing

Adjust padding and gaps:

```tsx
// Content padding
className="p-6 md:p-8"

// Form field spacing
className="space-y-6"

// Grid gaps
className="gap-6"
```

### Add New Tab

```tsx
const tabs = [
  // ... existing tabs
  {
    id: 'security',
    label: 'Security',
    icon: <SecurityIcon />,
  },
];

// Add corresponding panel
{activeTab === 'security' && (
  <div role="tabpanel" id="security-panel">
    {/* Security settings content */}
  </div>
)}
```

## 🔧 State Management

### Local State (Current)
```tsx
const [fullName, setFullName] = useState('');
const [email, setEmail] = useState('');
// ... more state
```

### With Form Library (Recommended for Production)

```tsx
import { useForm } from 'react-hook-form';

const { register, handleSubmit, formState: { errors } } = useForm();

<input {...register('email', { required: true })} />
```

### With Global State

```tsx
import { useSettings } from './hooks/useSettings';

const { settings, updateSettings } = useSettings();

<FormInput
  value={settings.email}
  onChange={(value) => updateSettings({ email: value })}
/>
```

## 🎯 Best Practices

1. **Validation**: Always validate email and required fields
2. **Feedback**: Show success/error messages clearly
3. **Auto-save**: Consider auto-saving settings (debounced)
4. **Confirmation**: Confirm before discarding unsaved changes
5. **Loading States**: Show loading during save operations
6. **Error Handling**: Handle API errors gracefully
7. **Accessibility**: Test with keyboard and screen reader
8. **Mobile**: Test on actual mobile devices
9. **Dark Mode**: Ensure proper contrast in both themes
10. **Performance**: Debounce expensive operations

## 📱 Responsive Behavior

### Mobile (<768px)
- Single column form layout
- Tabs scroll horizontally
- Full-width inputs and buttons
- Larger touch targets
- Reduced padding

### Desktop (≥768px)
- Two-column form layout
- All tabs visible
- Optimized spacing
- Hover effects enabled

## 🔧 Development

### File Structure
```
src/
├── components/settings/
│   ├── SettingsPanel.tsx   # Main component
│   ├── FormInput.tsx       # Text input
│   ├── Toggle.tsx          # Toggle switch
│   └── Select.tsx          # Dropdown select
└── docs/
    └── SettingsPanelComponent.md
```

### Dependencies
- React 18+
- TypeScript
- Tailwind CSS with dark mode

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Please ensure:
- TypeScript types are complete
- Accessibility standards met
- Dark mode support maintained
- Responsive design tested
- Form validation included
