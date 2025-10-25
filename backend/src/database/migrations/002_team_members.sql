-- Team members table for managing team member information and images
CREATE TABLE IF NOT EXISTS team_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  bio TEXT,
  image_path VARCHAR(500),
  original_filename VARCHAR(255),
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample team members
INSERT INTO team_members (name, role, email, bio, order_index) VALUES 
('Dr. Sarah Johnson', 'Principal Investigator', 'sarah.johnson@university.edu', 'Leading researcher with 15+ years of experience in machine learning and data science.', 1),
('Prof. Michael Chen', 'Co-Principal Investigator', 'michael.chen@university.edu', 'Expert in artificial intelligence and computer vision with numerous publications.', 2),
('Dr. Emily Rodriguez', 'Research Associate', 'emily.rodriguez@university.edu', 'Specialized in natural language processing and deep learning applications.', 3),
('Dr. James Wilson', 'Postdoctoral Researcher', 'james.wilson@university.edu', 'Focusing on explainable AI and ethical machine learning practices.', 4),
('Dr. Lisa Thompson', 'Research Assistant', 'lisa.thompson@university.edu', 'Working on data preprocessing and model optimization techniques.', 5);
