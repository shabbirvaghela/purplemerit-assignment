import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AuthModal from './AuthModal';

describe('AuthModal',()=>{
 it('shows email and mobile options',()=>{render(<MemoryRouter><AuthModal open onClose={()=>{}}/></MemoryRouter>);expect(screen.getByText('Welcome to Creators.app')).toBeInTheDocument();expect(screen.getByText('Use Mobile Number')).toBeInTheDocument();});
 it('validates an invalid email',()=>{render(<MemoryRouter><AuthModal open onClose={()=>{}}/></MemoryRouter>);fireEvent.change(screen.getByLabelText('Email address'),{target:{value:'invalid'}});fireEvent.click(screen.getByText('Continue with Email'));expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();});
});
