## 1. Architecture Design
```mermaid
graph TD
    A[Frontend] --> B[React Components]
    B --> C[State Management]
    B --> D[Routing]
    B --> E[UI Components]
    C --> F[Local Storage]
    A --> G[Backend API]
    G --> H[Supabase]
    H --> I[Authentication]
    H --> J[Database]
    H --> K[Storage]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Tailwind CSS@3 + Vite
- Initialization Tool: Vite
- Backend: Supabase (for authentication, database, and storage)
- Database: Supabase (PostgreSQL)
- State Management: Zustand
- Routing: React Router DOM
- UI Components: Custom components + Lucide React icons
- Charting: Chart.js for data visualization
- Animation: Framer Motion for smooth transitions

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with test introduction |
| /test | MBTI questionnaire |
| /results | Personality type results and analysis |
| /about | About MBTI theory and test methodology |
| /login | User login page |
| /register | User registration page |
| /profile | User profile and saved results |

## 4. API Definitions
### 4.1 Authentication API
- **Register**: POST /auth/register
  - Request: { email, password, name }
  - Response: { user, session }

- **Login**: POST /auth/login
  - Request: { email, password }
  - Response: { user, session }

- **Logout**: POST /auth/logout
  - Response: { success: true }

### 4.2 Test API
- **Submit Test**: POST /api/test/submit
  - Request: { answers: Array<number> }
  - Response: { type: string, scores: Object }

- **Get Test History**: GET /api/test/history
  - Response: Array<{ id, type, scores, date }>

- **Save Result**: POST /api/test/save
  - Request: { type, scores }
  - Response: { id, success: true }

## 5. Server Architecture Diagram
```mermaid
graph TD
    A[Frontend] --> B[Supabase Auth]
    A --> C[Supabase Database]
    A --> D[Supabase Storage]
    C --> E[Users Table]
    C --> F[Test Results Table]
    D --> G[PDF Results]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ TEST_RESULTS : has
    USERS {
        id UUID PK
        email String
        name String
        created_at Timestamp
    }
    TEST_RESULTS {
        id UUID PK
        user_id UUID FK
        personality_type String
        scores JSONB
        created_at Timestamp
    }
```

### 6.2 Data Definition Language
```sql
-- Create users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create test_results table
CREATE TABLE test_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    personality_type TEXT NOT NULL,
    scores JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on user_id for faster queries
CREATE INDEX idx_test_results_user_id ON test_results(user_id);

-- Grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT SELECT ON test_results TO anon;
GRANT ALL PRIVILEGES ON test_results TO authenticated;

-- Insert initial test questions (sample)
INSERT INTO test_questions (question, dimension, weight) VALUES
('I prefer spending time with others rather than alone', 'EI', 1),
('I focus on details rather than big picture', 'SN', 1),
('I make decisions based on logic rather than feelings', 'TF', 1),
('I prefer structured plans over spontaneous activities', 'JP', 1);
```

## 7. Frontend Architecture
### 7.1 Component Structure
- **Layout Components**:
  - AppLayout: Main layout with navigation
  - AuthLayout: Layout for login/register pages

- **Page Components**:
  - HomePage: Hero section and test introduction
  - TestPage: Questionnaire interface
  - ResultsPage: Personality analysis and recommendations
  - AboutPage: MBTI theory explanation
  - LoginPage: User authentication
  - RegisterPage: User registration
  - ProfilePage: User profile and test history

- **UI Components**:
  - ProgressBar: Test progress indicator
  - QuestionCard: Individual test question
  - ResultCard: Personality type result
  - ScoreChart: Visual representation of scores
  - CareerRecommendations: Job suggestions based on personality
  - RelationshipInsights: Compatibility analysis

### 7.2 State Management
- **Test State**:
  - Current question
  - User answers
  - Test progress
  - Test completion status

- **Results State**:
  - Personality type
  - Dimension scores
  - Career recommendations
  - Relationship insights

- **User State**:
  - Authentication status
  - User profile
  - Saved test results

### 7.3 Testing Strategy
- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test component interactions
- **End-to-End Tests**: Test complete user flows
- **Performance Tests**: Ensure fast load times and smooth animations

## 8. Backend Architecture
### 8.1 Supabase Configuration
- **Authentication**: Email/password authentication
- **Database**: PostgreSQL with row-level security
- **Storage**: For saving PDF results and user data

### 8.2 Security Considerations
- **CORS**: Properly configured CORS policy
- **Rate Limiting**: Prevent brute force attacks
- **Data Validation**: Server-side validation of test submissions
- **Privacy**: GDPR compliant data handling

## 9. Deployment Strategy
- **Hosting**: Vercel for frontend
- **Database**: Supabase
- **CI/CD**: GitHub Actions for automated testing and deployment
- **Monitoring**: Basic analytics for user engagement

## 10. Scalability Considerations
- **Frontend**: Code splitting for faster load times
- **Backend**: Supabase auto-scaling
- **Database**: Indexing for faster queries
- **Caching**: Client-side caching for repeated data