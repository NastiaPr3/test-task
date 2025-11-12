import { CSSProperties } from 'react';

export const appStyles = {
  header: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #e9ecef',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as CSSProperties,

  title: {
    margin: 0,
    color: '#495057',
  } as CSSProperties,

  menuButton: {
    padding: '12px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  } as CSSProperties,

  main: {
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto',
  } as CSSProperties,

  section: {
    marginBottom: '60px',
  } as CSSProperties,

  sectionTitle: {
    marginBottom: '30px',
    color: '#495057',
    fontSize: '24px',
    fontWeight: '600',
  } as CSSProperties,

  inputGrid: {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  } as CSSProperties,

  inputGroup: {
    // Base styles for input group container
  } as CSSProperties,

  inputLabel: {
    marginBottom: '10px',
    color: '#6c757d',
    fontSize: '16px',
    fontWeight: '500',
  } as CSSProperties,

  buttonGroup: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '30px',
  } as CSSProperties,

  successButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  } as CSSProperties,

  dangerButton: {
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  } as CSSProperties,
};

export const buttonHoverHandlers = {
  onMouseOver: (e: React.MouseEvent<HTMLButtonElement>) => {
    (e.target as HTMLButtonElement).style.backgroundColor = '#0056b3';
  },
  onMouseOut: (e: React.MouseEvent<HTMLButtonElement>) => {
    (e.target as HTMLButtonElement).style.backgroundColor = '#007bff';
  },
};
