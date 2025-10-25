import { db } from './config';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  try {
    // Create default admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await db('users').insert({
      username: 'admin',
      email: 'admin@researchproject.com',
      password_hash: hashedPassword,
      role: 'admin'
    });

    // Seed domain sections
    const domainSections = [
      {
        title: 'Literature Survey',
        content: 'Comprehensive review of existing research and publications in the field. We analyzed over 50 academic papers and industry reports to understand the current state of the art and identify gaps in existing solutions.',
        order_index: 1
      },
      {
        title: 'Research Gap',
        content: 'Identified critical gaps in current solutions that our research addresses. The existing approaches lack integration, scalability, and user-centric design principles that our solution provides.',
        order_index: 2
      },
      {
        title: 'Research Problem',
        content: 'The primary problem we are solving is the inefficiency and lack of integration in current systems. Our research focuses on creating a unified, scalable solution that addresses these challenges.',
        order_index: 3
      },
      {
        title: 'Research Objectives',
        content: 'Our main objectives are to develop an innovative solution, validate its effectiveness, and demonstrate its practical applicability. We aim to contribute to the field through both theoretical insights and practical implementations.',
        order_index: 4
      },
      {
        title: 'Methodology',
        content: 'We employ a mixed-methods approach combining literature review, system design, implementation, and empirical evaluation. Our methodology ensures rigorous validation of our hypotheses and findings.',
        order_index: 5
      },
      {
        title: 'Technologies Used',
        content: 'We leverage modern technologies including Next.js, React, TypeScript, Tailwind CSS, and cloud-based services. These technologies enable us to build scalable, maintainable, and user-friendly solutions.',
        order_index: 6
      }
    ];

    await db('domain_sections').insert(domainSections);

    // Seed milestones
    const milestones = [
      {
        title: 'Project Proposal',
        date: 'September 2024',
        marks: '20/20',
        status: 'completed',
        description: 'Initial project proposal submission with problem statement, objectives, and methodology.',
        order_index: 1
      },
      {
        title: 'Progress Presentation 1',
        date: 'November 2024',
        marks: '25/25',
        status: 'completed',
        description: 'First progress presentation showcasing literature review and initial design concepts.',
        order_index: 2
      },
      {
        title: 'Progress Presentation 2',
        date: 'January 2025',
        marks: '25/25',
        status: 'completed',
        description: 'Second progress presentation demonstrating prototype implementation and testing results.',
        order_index: 3
      },
      {
        title: 'Final Assessment',
        date: 'March 2025',
        marks: 'Pending',
        status: 'upcoming',
        description: 'Final project submission with complete implementation, documentation, and evaluation.',
        order_index: 4
      },
      {
        title: 'Viva Voce',
        date: 'April 2025',
        marks: 'Pending',
        status: 'upcoming',
        description: 'Oral examination and defense of the research project before the evaluation panel.',
        order_index: 5
      }
    ];

    await db('milestones').insert(milestones);

    // Seed documents
    const documents = [
      {
        title: 'Project Proposal Document',
        date: 'September 2024',
        size: '2.4 MB',
        type: 'PDF',
        file_path: '/uploads/documents/proposal.pdf',
        original_filename: 'proposal.pdf'
      },
      {
        title: 'Literature Review Report',
        date: 'October 2024',
        size: '3.1 MB',
        type: 'PDF',
        file_path: '/uploads/documents/literature-review.pdf',
        original_filename: 'literature-review.pdf'
      },
      {
        title: 'System Design Document',
        date: 'December 2024',
        size: '4.2 MB',
        type: 'PDF',
        file_path: '/uploads/documents/system-design.pdf',
        original_filename: 'system-design.pdf'
      },
      {
        title: 'Implementation Report',
        date: 'January 2025',
        size: '5.8 MB',
        type: 'PDF',
        file_path: '/uploads/documents/implementation.pdf',
        original_filename: 'implementation.pdf'
      },
      {
        title: 'Testing & Evaluation Report',
        date: 'February 2025',
        size: '3.5 MB',
        type: 'PDF',
        file_path: '/uploads/documents/testing-evaluation.pdf',
        original_filename: 'testing-evaluation.pdf'
      },
      {
        title: 'Final Project Report',
        date: 'March 2025',
        size: '6.2 MB',
        type: 'PDF',
        file_path: '/uploads/documents/final-report.pdf',
        original_filename: 'final-report.pdf'
      }
    ];

    await db('documents').insert(documents);

    // Seed presentations
    const presentations = [
      {
        title: 'Proposal Presentation',
        date: 'September 2024',
        slides: 25,
        thumbnail_path: '/presentation-slide-proposal.jpg',
        file_path: '/uploads/presentations/proposal.pptx',
        original_filename: 'proposal.pptx'
      },
      {
        title: 'Progress Presentation 1',
        date: 'November 2024',
        slides: 32,
        thumbnail_path: '/presentation-slide-progress-research.jpg',
        file_path: '/uploads/presentations/progress-1.pptx',
        original_filename: 'progress-1.pptx'
      },
      {
        title: 'Progress Presentation 2',
        date: 'January 2025',
        slides: 38,
        thumbnail_path: '/presentation-slide-implementation-demo.jpg',
        file_path: '/uploads/presentations/progress-2.pptx',
        original_filename: 'progress-2.pptx'
      },
      {
        title: 'Final Presentation',
        date: 'March 2025',
        slides: 45,
        thumbnail_path: '/presentation-slide-final-project-results.jpg',
        file_path: '/uploads/presentations/final.pptx',
        original_filename: 'final.pptx'
      }
    ];

    await db('presentations').insert(presentations);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}
