import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Notes App - delete and edit functionality', () => {
  test('deletes a note', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Delete Me' } });
    fireEvent.change(contentInput, { target: { value: 'To be deleted.' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Delete Me')).toBeInTheDocument();

    // Click delete
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
    expect(screen.queryByText('To be deleted.')).not.toBeInTheDocument();
  });

  test('edits a note', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Edit Me' } });
    fireEvent.change(contentInput, { target: { value: 'Original content.' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Edit Me')).toBeInTheDocument();

    // Click edit
    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);

    // Change title and content
    const editTitleInput = screen.getByPlaceholderText('Title');
    const editContentInput = screen.getByPlaceholderText('Content');
    const saveButton = screen.getByRole('button', { name: /save/i });

    fireEvent.change(editTitleInput, { target: { value: 'Edited Title' } });
    fireEvent.change(editContentInput, { target: { value: 'Edited content.' } });
    fireEvent.click(saveButton);

    // Check updated note
    expect(screen.getByText('Edited Title')).toBeInTheDocument();
    expect(screen.getByText('Edited content.')).toBeInTheDocument();
    // Old content should not be present
    expect(screen.queryByText('Edit Me')).not.toBeInTheDocument();
    expect(screen.queryByText('Original content.')).not.toBeInTheDocument();
  });


describe('Notes App - addNote functionality', () => {
  test('adds a valid note', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    fireEvent.change(titleInput, { target: { value: 'Test Note' } });
    fireEvent.change(contentInput, { target: { value: 'This is a test.' } });
    fireEvent.click(addButton);

    // Note should appear in the list
    expect(screen.getByText('Test Note')).toBeInTheDocument();
    expect(screen.getByText('This is a test.')).toBeInTheDocument();
    // Error should not be shown
    expect(screen.queryByText(/cannot be empty/i)).not.toBeInTheDocument();
  });

  test('does not add note if title or content is empty', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Try empty title
    fireEvent.change(titleInput, { target: { value: '' } });
    fireEvent.change(contentInput, { target: { value: 'Some content' } });
    fireEvent.click(addButton);
    expect(screen.getByText(/cannot be empty/i)).toBeInTheDocument();
    expect(screen.queryByText('Some content')).not.toBeInTheDocument();

    // Try empty content
    fireEvent.change(titleInput, { target: { value: 'Title' } });
    fireEvent.change(contentInput, { target: { value: '' } });
    fireEvent.click(addButton);
    expect(screen.getByText(/cannot be empty/i)).toBeInTheDocument();
    expect(screen.queryByText('Title')).not.toBeInTheDocument();

    // Try both empty
    fireEvent.change(titleInput, { target: { value: '' } });
    fireEvent.change(contentInput, { target: { value: '' } });
    fireEvent.click(addButton);
    expect(screen.getByText(/cannot be empty/i)).toBeInTheDocument();
    });
  });
  });
// ...existing code...
