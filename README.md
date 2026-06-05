# CivilLens - AI-Powered Civic Document Intelligence Platform
<img width="1680" height="885" alt="Screenshot 2026-06-05 at 7 58 01 PM" src="https://github.com/user-attachments/assets/669e628b-f871-4e5d-84d7-750a4da42e41" />

A comprehensive frontend prototype for understanding government documents through AI-powered analysis, visualization, and natural language queries.

## Features

### 🏠 Landing Page
- Hero section with compelling value proposition
- Feature highlights showcasing the platform capabilities
- Recommended documents section with category badges
- Clean, professional civic-government aesthetic

### 🔐 Authentication
- **Registration**: Email validation, password strength requirements (8+ chars, uppercase, digit, special character)
- **Login**: Simple email/password authentication with mock JWT storage
- Client-side validation with inline error messages
- Accessible form design with proper ARIA attributes

### 📊 Dashboard
- Persistent document sidebar with status badges (QUEUED | PROCESSING | COMPLETED | FAILED)
- Quick statistics cards (Documents Uploaded, Entities Extracted, Queries Asked)
- Recent activity feed
- Clean, data-driven interface
- <img width="1680" height="917" alt="Screenshot 2026-06-05 at 8 00 04 PM" src="https://github.com/user-attachments/assets/49ff3855-d38a-4b94-915e-08ab8c182ee7" />


### 📤 Document Upload
- Drag-and-drop file upload zone
- File type validation (PDF, XLS, XLSX, CSV)
- File size validation (50MB limit)
- Real-time upload progress bars
- Simulated processing pipeline with status transitions
  <img width="1680" height="914" alt="Screenshot 2026-06-05 at 7 59 42 PM" src="https://github.com/user-attachments/assets/c78ff82a-6458-4a67-90f1-5fa50a7fd11c" />

### 📈 Document Explorer
Three comprehensive tabs for document analysis:

#### Visual Dashboard
- **Budget Allocation**: Interactive pie/bar charts with toggle functionality
- **Department Spending**: Bar chart visualization
- **Year-over-Year Trends**: Line chart showing historical data
- Export functionality for charts (PNG download)
- Hover tooltips and data source labels

#### Knowledge Graph
- SVG-based node-link visualization
- Interactive nodes (Departments, Budgets, Policies, Programs)
- Relationship edges (ALLOCATES, GOVERNS, FUNDED BY)
- Click-to-inspect node details
- Color-coded entity types
  <img width="1346" height="887" alt="Screenshot 2026-06-05 at 8 00 54 PM" src="https://github.com/user-attachments/assets/2f5c4de3-cb00-4fd8-8678-fdbe4a402c7c" />


#### Extracted Entities
- Structured table with entity information
- Confidence score visualization (0.0-1.0)
- Entity categorization (Department, Program, Policy, Budget)
- Source page references
- <img width="1187" height="624" alt="Screenshot 2026-06-05 at 8 01 30 PM" src="https://github.com/user-attachments/assets/4e115329-9d2a-438b-b333-85a88e237f34" />
<img width="1187" height="624" alt="Screenshot 2026-06-05 at 8 01 30 PM" src="https://github.com/user-attachments/assets/ed87ae60-516b-4074-a357-43ff81f40f7e" />
<img width="1199" height="677" alt="Screenshot 2026-06-05 at 8 01 48 PM" src="https://github.com/user-attachments/assets/22fe8131-e673-4ce2-a3ba-195663a3e9ca" />
<img width="1198" height="651" alt="Screenshot 2026-06-05 at 8 01 58 PM" src="https://github.com/user-attachments/assets/3b32530b-a5ac-438d-842b-f8356111e979" />




### 💬 Q&A Chat Interface
- Full-page conversational UI
- Message history persistence
- AI-powered responses with source citations
- Disclaimer notices for AI-generated content
- Feedback mechanisms (thumbs up/down)
- Graceful error handling

### 🔍 Search & Explore
- Advanced search with keyword highlighting
- Multi-criteria filtering:
  - Department (multi-select)
  - Category (multi-select)
  - Year range slider (2018-2025)
  - File type (PDF/XLS/CSV)
- Sort options (Relevance | Date)
- Responsive result cards with metadata

## Design System

- **Colors**:
  - Primary: Deep Navy (#0F1F3D)
  - Accent: Electric Blue (#2563EB)
  - Secondary: Slate Gray (#64748B)
  - Success: Green (#10B981)
  - Error: Red (#EF4444)

- **Typography**:
  - Body: IBM Plex Sans
  - Data/Numbers: IBM Plex Mono

- **Layout**:
  - Persistent top navigation
  - Left sidebar for document navigation
  - Main content area with responsive design

## Technology Stack

- **Frontend**: React 18 with hooks
- **Routing**: React Router v6
- **Styling**: Tailwind CSS (inline classes)
- **Charts**: Recharts library
- **State Management**: React Context API
- **Build Tool**: Vite
- **AI Integration**: Anthropic Claude API (claude-sonnet-4-20250514)

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## API Integration

The application includes Anthropic API integration for AI features. To enable real AI functionality:

1. Replace `YOUR_API_KEY_HERE` in the `callAnthropicAPI` function with your actual Anthropic API key
2. The API is used for:
   - Generating mock extracted entities
   - Creating chart data visualizations
   - Building knowledge graph structures
   - Answering user questions with citations

## File Structure

```
SEPM/
├── CivilLens.jsx          # Main React application (all components)
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── index.html            # HTML entry point
├── src/
│   └── main.jsx          # React DOM render
└── README.md             # This file
```

## Usage

1. **Getting Started**: Visit the landing page and register for an account
2. **Upload Documents**: Navigate to the Upload page to add PDF, XLS, XLSX, or CSV files
3. **Explore Documents**: Click on completed documents to view detailed analysis
4. **Ask Questions**: Use the chat interface to query your documents
5. **Search & Filter**: Use the Explore page to find specific documents

## State Management

The application uses React Context for global state management:
- `isAuthenticated`: User authentication status
- `currentUser`: Logged-in user information
- `documents`: Array of uploaded documents with metadata
- `selectedDocumentId`: Currently selected document
- `chatHistory`: Conversation history for Q&A
- `searchResults`: Search query results

All state is stored in-memory for the session (no localStorage persistence).

## Accessibility Features

- Keyboard navigation support
- WCAG 2.1 AA color contrast compliance
- Descriptive ARIA labels on interactive elements
- Form error messages associated via `aria-describedby`
- Semantic HTML structure

## Error Handling

- File validation with inline error messages
- API failure handling with user-friendly error cards
- Empty state handling for search results
- Graceful degradation when AI services are unavailable
- Form validation with real-time feedback

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and desktop
- Touch-friendly interface elements

## Future Enhancements

- Real Anthropic API integration
- Document processing backend
- User authentication with real JWT
- Database persistence
- Advanced analytics dashboard
- Multi-language support
- Document collaboration features

## License

MIT License - feel free to use this prototype for your civic document intelligence needs.
