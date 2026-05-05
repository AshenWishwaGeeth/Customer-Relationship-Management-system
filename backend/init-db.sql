-- CRM Database Initialization Script
-- Run this file to set up the database tables for the CRM application

-- Drop existing database if it exists
DROP DATABASE IF EXISTS crm_db;

-- Create the database
CREATE DATABASE crm_db;
USE crm_db;

-- Users table for authentication
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insert test user (email: admin@example.com, password: password123)
INSERT INTO users (email, password, name) 
VALUES ('admin@example.com', 'password123', 'Admin User');

-- Leads table
CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_name VARCHAR(255) NOT NULL,
  company_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  lead_source ENUM('Website', 'LinkedIn', 'Referral', 'Cold Email', 'Event') DEFAULT 'Website',
  assigned_salesperson VARCHAR(255),
  status ENUM('New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost') DEFAULT 'New',
  estimated_deal_value DECIMAL(12, 2) DEFAULT 0.00,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_lead_source (lead_source),
  INDEX idx_assigned_salesperson (assigned_salesperson),
  INDEX idx_created_date (created_date)
) ENGINE=InnoDB;

-- Notes table
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_id INT NOT NULL,
  note_content TEXT NOT NULL,
  created_by VARCHAR(255),
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  INDEX idx_lead_id (lead_id),
  INDEX idx_created_date (created_date)
) ENGINE=InnoDB;

-- Sample data for testing
INSERT INTO leads (lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value)
VALUES 
('John Doe', 'Tech Corp', 'john@techcorp.com', '+1-555-0101', 'Website', 'John Smith', 'New', 50000),
('Jane Smith', 'Innovation Inc', 'jane@innovationinc.com', '+1-555-0102', 'LinkedIn', 'Sarah Johnson', 'Qualified', 75000),
('Mike Johnson', 'Digital Solutions', 'mike@digitalsolutions.com', '+1-555-0103', 'Referral', 'Mike Brown', 'Contacted', 100000),
('Emily Brown', 'Future Ventures', 'emily@futureventures.com', '+1-555-0104', 'Cold Email', 'Emily Davis', 'Proposal Sent', 150000),
('Alex Wilson', 'Cloud Systems', 'alex@cloudsystems.com', '+1-555-0105', 'Event', 'John Smith', 'Won', 200000),
('Sarah Lee', 'Data Analytics Co', 'sarah@dataanalytics.com', '+1-555-0106', 'Website', 'Sarah Johnson', 'Lost', 80000),
('Chris Martinez', 'Web Design Studio', 'chris@webdesign.com', '+1-555-0107', 'Referral', 'Mike Brown', 'New', 45000),
('Lisa Anderson', 'Mobile Apps Inc', 'lisa@mobileapps.com', '+1-555-0108', 'LinkedIn', 'Emily Davis', 'Qualified', 120000);

-- Insert sample notes
INSERT INTO notes (lead_id, note_content, created_by)
VALUES 
(1, 'Initial contact made. Interested in demo.', 'John Smith'),
(1, 'Demo scheduled for next week.', 'John Smith'),
(2, 'Qualified lead. Budget confirmed.', 'Sarah Johnson'),
(3, 'Email sent with proposal.', 'Mike Brown'),
(5, 'Contract signed! Won the deal.', 'John Smith'),
(6, 'Client chose competitor. Mark as lost.', 'Sarah Johnson');

-- Create indexes for common queries
ALTER TABLE leads ADD INDEX idx_status_date (status, created_date);
ALTER TABLE leads ADD INDEX idx_company_search (company_name);
ALTER TABLE leads ADD INDEX idx_email_search (email);
