import { Container } from '@mui/material';
import AppHeader from './components/AppHeader';
import UsersPage from './features/users/UsersPage';

export default function App() {
  return (
    <>
      <AppHeader />
      <Container maxWidth="md" sx={{ py: 3 }}>
        <UsersPage />
      </Container>
    </>
  );
}
