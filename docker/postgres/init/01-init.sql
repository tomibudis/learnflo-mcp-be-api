-- LearnFlo Database Initialization Script
-- This script creates the initial database schema

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Create custom types
CREATE TYPE user_role AS ENUM ('student', 'instructor', 'admin');
CREATE TYPE course_difficulty AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'cancelled', 'refunded');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20),
    avatar_url TEXT,
    role user_role DEFAULT 'student',
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    email_verified_at TIMESTAMP,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Courses table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    instructor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price INTEGER NOT NULL CHECK (price >= 0), -- Store in cents
    thumbnail_url TEXT,
    trailer_url TEXT,
    categories TEXT[] DEFAULT '{}',
    difficulty course_difficulty,
    max_students INTEGER,
    is_published BOOLEAN DEFAULT false,
    ai_metadata JSONB DEFAULT '{}', -- AI-generated descriptions, tags, etc.
    enrolled_students_count INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2) CHECK (average_rating >= 0 AND average_rating <= 5),
    review_count INTEGER DEFAULT 0,
    total_lessons INTEGER DEFAULT 0,
    total_duration INTEGER DEFAULT 0, -- in seconds
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Course modules table
CREATE TABLE course_modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(course_id, order_index)
);

-- Course lessons table
CREATE TABLE course_lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID NOT NULL REFERENCES course_modules(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    video_url TEXT NOT NULL,
    duration INTEGER NOT NULL CHECK (duration >= 0), -- in seconds
    order_index INTEGER NOT NULL,
    is_preview BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(module_id, order_index)
);

-- Enrollments table
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    status enrollment_status DEFAULT 'active',
    enrolled_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP,
    last_accessed_at TIMESTAMP DEFAULT NOW(),
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    total_time_spent INTEGER DEFAULT 0 CHECK (total_time_spent >= 0), -- in seconds
    payment_amount INTEGER NOT NULL CHECK (payment_amount >= 0),
    payment_currency VARCHAR(3) DEFAULT 'USD',
    payment_status payment_status DEFAULT 'pending',
    payment_intent_id VARCHAR(255),
    coupon_code VARCHAR(100),
    discount_amount INTEGER DEFAULT 0 CHECK (discount_amount >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- User progress tracking table
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES course_lessons(id) ON DELETE CASCADE,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    is_completed BOOLEAN DEFAULT false,
    time_spent INTEGER DEFAULT 0 CHECK (time_spent >= 0), -- in seconds
    last_position INTEGER DEFAULT 0 CHECK (last_position >= 0), -- video position in seconds
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, lesson_id, enrollment_id)
);

-- Course reviews table
CREATE TABLE course_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- User bookmarks table
CREATE TABLE user_bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_at ON users(created_at);

CREATE INDEX idx_courses_instructor_id ON courses(instructor_id);
CREATE INDEX idx_courses_is_published ON courses(is_published);
CREATE INDEX idx_courses_difficulty ON courses(difficulty);
CREATE INDEX idx_courses_categories ON courses USING GIN(categories);
CREATE INDEX idx_courses_ai_metadata ON courses USING GIN(ai_metadata);
CREATE INDEX idx_courses_created_at ON courses(created_at);
CREATE INDEX idx_courses_price ON courses(price);
CREATE INDEX idx_courses_average_rating ON courses(average_rating);

CREATE INDEX idx_course_modules_course_id ON course_modules(course_id);
CREATE INDEX idx_course_modules_order_index ON course_modules(course_id, order_index);

CREATE INDEX idx_course_lessons_module_id ON course_lessons(module_id);
CREATE INDEX idx_course_lessons_order_index ON course_lessons(module_id, order_index);

CREATE INDEX idx_enrollments_user_id ON enrollments(user_id);
CREATE INDEX idx_enrollments_course_id ON enrollments(course_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);
CREATE INDEX idx_enrollments_enrolled_at ON enrollments(enrolled_at);

CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_progress(lesson_id);
CREATE INDEX idx_user_progress_enrollment_id ON user_progress(enrollment_id);
CREATE INDEX idx_user_progress_is_completed ON user_progress(is_completed);

CREATE INDEX idx_course_reviews_course_id ON course_reviews(course_id);
CREATE INDEX idx_course_reviews_user_id ON course_reviews(user_id);
CREATE INDEX idx_course_reviews_rating ON course_reviews(rating);
CREATE INDEX idx_course_reviews_created_at ON course_reviews(created_at);

CREATE INDEX idx_user_bookmarks_user_id ON user_bookmarks(user_id);
CREATE INDEX idx_user_bookmarks_course_id ON user_bookmarks(course_id);

-- Create full-text search indexes
CREATE INDEX idx_courses_title_search ON courses USING GIN(to_tsvector('english', title));
CREATE INDEX idx_courses_description_search ON courses USING GIN(to_tsvector('english', description));

-- Create functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_course_modules_updated_at BEFORE UPDATE ON course_modules FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_course_lessons_updated_at BEFORE UPDATE ON course_lessons FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_enrollments_updated_at BEFORE UPDATE ON enrollments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_progress_updated_at BEFORE UPDATE ON user_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_course_reviews_updated_at BEFORE UPDATE ON course_reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to update course statistics
CREATE OR REPLACE FUNCTION update_course_statistics()
RETURNS TRIGGER AS $$
BEGIN
    -- Update total lessons and duration for the course
    UPDATE courses 
    SET 
        total_lessons = (
            SELECT COUNT(*) 
            FROM course_lessons cl 
            JOIN course_modules cm ON cl.module_id = cm.id 
            WHERE cm.course_id = NEW.course_id
        ),
        total_duration = (
            SELECT COALESCE(SUM(cl.duration), 0) 
            FROM course_lessons cl 
            JOIN course_modules cm ON cl.module_id = cm.id 
            WHERE cm.course_id = NEW.course_id
        )
    WHERE id = NEW.course_id;
    
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for course statistics updates
CREATE TRIGGER update_course_stats_on_lesson_insert 
    AFTER INSERT ON course_lessons 
    FOR EACH ROW EXECUTE FUNCTION update_course_statistics();

CREATE TRIGGER update_course_stats_on_lesson_update 
    AFTER UPDATE ON course_lessons 
    FOR EACH ROW EXECUTE FUNCTION update_course_statistics();

CREATE TRIGGER update_course_stats_on_lesson_delete 
    AFTER DELETE ON course_lessons 
    FOR EACH ROW EXECUTE FUNCTION update_course_statistics();

-- Create function to update enrollment count
CREATE OR REPLACE FUNCTION update_enrollment_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE courses 
        SET enrolled_students_count = enrolled_students_count + 1 
        WHERE id = NEW.course_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE courses 
        SET enrolled_students_count = enrolled_students_count - 1 
        WHERE id = OLD.course_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

-- Create triggers for enrollment count updates
CREATE TRIGGER update_enrollment_count_on_insert 
    AFTER INSERT ON enrollments 
    FOR EACH ROW EXECUTE FUNCTION update_enrollment_count();

CREATE TRIGGER update_enrollment_count_on_delete 
    AFTER DELETE ON enrollments 
    FOR EACH ROW EXECUTE FUNCTION update_enrollment_count();

-- Create function to update course rating
CREATE OR REPLACE FUNCTION update_course_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE courses 
    SET 
        average_rating = (
            SELECT COALESCE(AVG(rating), 0) 
            FROM course_reviews 
            WHERE course_id = NEW.course_id
        ),
        review_count = (
            SELECT COUNT(*) 
            FROM course_reviews 
            WHERE course_id = NEW.course_id
        )
    WHERE id = NEW.course_id;
    
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for course rating updates
CREATE TRIGGER update_course_rating_on_review_insert 
    AFTER INSERT ON course_reviews 
    FOR EACH ROW EXECUTE FUNCTION update_course_rating();

CREATE TRIGGER update_course_rating_on_review_update 
    AFTER UPDATE ON course_reviews 
    FOR EACH ROW EXECUTE FUNCTION update_course_rating();

CREATE TRIGGER update_course_rating_on_review_delete 
    AFTER DELETE ON course_reviews 
    FOR EACH ROW EXECUTE FUNCTION update_course_rating();

-- Insert sample data for testing
INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES
('admin@learnflo.com', '$2b$10$example.hash.here', 'Admin', 'User', 'admin'),
('instructor@learnflo.com', '$2b$10$example.hash.here', 'John', 'Doe', 'instructor'),
('student@learnflo.com', '$2b$10$example.hash.here', 'Jane', 'Smith', 'student');

-- Grant necessary permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO learnflo_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO learnflo_user;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO learnflo_user; 