import { AppProvider, useApp } from "./context/AppContext";
import { StoreProvider } from "./context/StoreContext";
import AppShell from "./components/layout/AppShell";
import RoleSelector from "./screens/RoleSelector";

function Root() {
  const { role } = useApp();
  return role ? <AppShell /> : <RoleSelector />;
}

export default function App() {
  return (
    <StoreProvider>
      <AppProvider>
        <Root />
      </AppProvider>
    </StoreProvider>
  );
}
