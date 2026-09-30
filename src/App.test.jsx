import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./theme/theme";
import { ColorModeProvider } from "./components/ui/color-mode";
import App from "./App";

const renderApp = (route = "/") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <ChakraProvider value={system}>
        <ColorModeProvider>
          <App />
        </ColorModeProvider>
      </ChakraProvider>
    </MemoryRouter>
  );

test("renders without crashing on the home route", () => {
  renderApp();
});

test("renders the 404 page for an unknown route", async () => {
  renderApp("/this-route-does-not-exist");
  expect(await screen.findByText(/404/i)).toBeInTheDocument();
});
